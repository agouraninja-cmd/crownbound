// HIND 302 — Hindi Conversation & Culture. Professor Raghav Awasthi, the Peacock
// Room in the Marigold Pavilion. The last Hindi class: the three words for “you”
// (तू, तुम, आप) with their verb endings, commands, possessives and the cases where
// each fits; respect in grammar (जी, the plural verb for one respected person,
// मेरे पिताजी आ रहे हैं, and the family and street titles भैया, दीदी, आंटी, अंकल,
// चाचा, मामा, मौसी, बुआ); the customs of hosting and visiting (offering, refusing
// once, insisting, praising food, festival greetings); and how Hindi, Urdu and
// English mix in daily talk (the shared everyday speech, Hinglish, English
// nouns and verbs inside Hindi grammar). It builds on HIND 301 (the three
// stocks of words, जो … वह …, the paired verbs) and on every earlier class.
// Customs are described as they are widely practiced in north India; the lessons
// say “many families” and “check what others do” where practice differs.
// Romanization as in HIND 101: a bar over a vowel is long, ṅ the nasal hum, ṭ ḍ the
// curled-tongue t and d, ṛ the flapped r. A `say` line gives the romanization first
// and then a plain-letter respelling, a nasal vowel written (n). Standard Hindi of
// the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// Typed Roman spellings of Hindi vary a lot (hain / hai, kaise / kaisay). rom() lays
// them side by side: each part is one word or alternatives joined by “|”, and
// every way through is a form to accept. dv() gives a Devanagari answer with and
// without its dots (nukta) and its moon-dot (ँ for ं), as people type it.
const rom = (...parts) =>
  parts.reduce((all, part) => all.flatMap((a) => part.split('|').map((b) => (a ? `${a} ${b}` : b))), ['']);
const dv = (...list) =>
  [...new Set(list.flatMap((s) => [s, s.replace(/़/g, ''), s.replace(/ँ/g, 'ं'), s.replace(/़/g, '').replace(/ँ/g, 'ं')]))];

const AAP = 'aap|ap';
const HAIN = 'hain|hein|haiñ';
const KAISE = 'kaise|kaisay|kaisi|kaisee';
const KYA = 'kya|kyaa';
const NAHI = 'nahi|nahin|nahee';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind302-1',
    title: 'Three words for “you”: तू, तुम, आप, and when each fits',
    minutes: 13,
    goals: [
      'Use तू, तुम and आप with their own verb endings, commands and possessives',
      'Pick the right “you” for family, friends, strangers and elders',
      'Repair a slip politely with माफ़ कीजिए',
    ],
    steps: [
      {
        say: 'नमस्ते, and welcome to the last class of the series. Hindi has three words for “you,” and the one you choose tells people how you feel about them.',
        board: {
          title: 'HIND 302 · Three “you”s',
          lines: [
            'तू — very close: a child, a sibling, a best friend',
            'तुम — friendly, between equals, to the young',
            'आप — respect: strangers, elders, bosses',
            'When in doubt, say आप',
          ],
        },
      },
      {
        say: 'Each “you” has its own verb ending, and the endings repeat in every tense. Learn this one row and you can speak to anyone.',
        board: {
          title: 'The verb follows the “you”',
          lines: [
            'तू क्या कर रहा है?   (to one close person)',
            'तुम क्या कर रहे हो?   (to a friend)',
            'आप क्या कर रहे हैं?   (to someone respected)',
            'तू जाता है · तुम जाते हो · आप जाते हैं',
            'तू जाएगा · तुम जाओगे · आप जाएँगे',
          ],
        },
      },
      { say: 'तू is for the very closest: a small child, a sibling, a best friend, and God in a prayer. To a stranger it is rude, and it can start a fight.' },
      { phrase: { text: 'तू कैसा है?', say: 'tū kaisā hai? · too kai-saa hai', means: 'How are you? (to a very close friend or a child)' } },
      { say: 'तुम is the everyday “you” between equals and to those younger: classmates, friends, a younger cousin, a worker. Many couples use it too.' },
      { phrase: { text: 'तुम कैसे हो?', say: 'tum kaise ho? · toom kai-seh ho', means: 'How are you? (to a friend or equal)' } },
      { speak: { text: 'तुम कैसे हो?', say: 'tum kaise ho? · toom kai-seh ho', means: 'How are you? (to a friend)' } },
      { say: 'आप is the respectful “you.” It goes to elders, strangers, teachers, bosses and customers. It takes the plural verb, even for one person.' },
      { phrase: { text: 'आप कैसे हैं?', say: 'āp kaise haiṅ? · aap kai-seh hai(n)', means: 'How are you? (polite)' } },
      { speak: { text: 'आप कैसे हैं?', say: 'āp kaise haiṅ? · aap kai-seh hai(n)', means: 'How are you? (polite)' } },
      {
        say: 'Here is the whole map in one board. Copy it down. Families differ, so watch what the people around you do, and follow them.',
        board: {
          title: 'Who gets which “you”',
          lines: [
            'तू: a small child, a sibling, a best friend',
            'तुम: a classmate, a friend, a younger relative',
            'आप: elders, strangers, teachers, bosses, customers',
            'A couple may use तुम or आप: families differ',
          ],
        },
      },
      { say: 'Hindi often drops the word “you” and lets the verb carry it. बैठिए already means आप. Listen for the ending, and you will know who is being spoken to.' },
      {
        say: 'Commands change too. तू takes the bare root, तुम adds ओ, and आप adds इए. A few verbs are irregular: कीजिए, दीजिए, लीजिए, पीजिए.',
        board: {
          title: 'Commands, and “your”',
          lines: [
            'तू: बैठ · खा · जा        तेरा नाम',
            'तुम: बैठो · खाओ · जाओ     तुम्हारा नाम',
            'आप: बैठिए · खाइए · जाइए    आपका नाम',
            'कर / करो / कीजिए · दे / दो / दीजिए',
            'to you: तुझे / तुम्हें / आपको',
          ],
        },
      },
      {
        check: {
          ask: 'You say “sit down” to a classmate your age, a friend. Which word fits?',
          replies: ['बैठिए', 'बैठो', 'बैठ'],
          right: 1,
          why: 'तुम takes ओ: बैठो. बैठिए is for आप, a stranger or an elder. बैठ is for तू, a child or a very close friend.',
        },
      },
      { say: 'The rule of safety: when you are unsure, use आप. Nobody is offended by too much respect. You may drop it, but only when invited. Never start with तू.' },
      {
        check: {
          ask: 'A young cashier, about your age, serves you at a shop you have never visited. Which “you” is the safe choice?',
          replies: ['तू', 'तुम', 'आप'],
          right: 2,
          why: 'With a stranger, आप is always safe, even when the person is your age. तू would be rude, and तुम is for people you already know well.',
        },
      },
      { say: 'You may hear even a stranger use तू in a song, or in a fight. In a song it is love or prayer, and in a fight it is an insult. The word is the same.' },
      { say: 'Practice makes this automatic. Come to the swing, where Sarla Aunty’s visitors are arriving. Choose the right “you” for each.' },
      {
        lab: {
          title: 'Guests at the swing: who gets which “you”?',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty’s visitors are arriving one after another. For each one, you choose the right “you.”',
          steps: [
            {
              do: 'An elderly shopkeeper brings sweets',
              ask: 'You thank him. Which line is right?',
              replies: ['आपका बहुत शुक्रिया', 'तेरा बहुत शुक्रिया', 'तुम्हारा बहुत शुक्रिया'],
              right: 0,
              why: 'An older stranger gets आप, and आपका is its “your.” तेरा is for a child or a very close friend, and तुम्हारा is for an equal.',
            },
            {
              do: 'Aunty’s little grandson runs in',
              ask: 'Which line does Aunty say, with the warmest, closest “you”?',
              replies: ['आप दूध पी लीजिए', 'तू दूध पी ले', 'तुम दूध पी लीजिए'],
              right: 1,
              why: 'To a small child she says तू, with the bare root: पी ले. The other two are आप and तुम forms, and तुम with लीजिए is not even a correct pair.',
            },
            {
              do: 'Your classmate Dev arrives',
              ask: 'Which question is correct with तुम?',
              replies: ['तुम कब आया?', 'तुम कब आते हैं?', 'तुम कब आए?'],
              right: 2,
              why: 'तुम takes the plural-looking verb: आए. आया belongs to तू or to “he,” and आते हैं belongs to आप.',
            },
            {
              do: 'An older man you have never met sits down',
              ask: 'You offer him tea. Which line?',
              replies: ['आप चाय लेंगे?', 'तू चाय लेगा?', 'तुम चाय लोगे?'],
              right: 0,
              why: 'An older stranger gets आप with the plural future: लेंगे. तू and तुम would sound too familiar, and even rude.',
            },
          ],
          record: 'List five real people in your life. Beside each, write the “you” a Hindi speaker would use for them.',
          after: 'You see it now. The three words are three distances, and a good speaker moves between them with care.',
        },
      },
      { say: 'आप has one more job. It is also a polite “you all”: आप सब. For a casual group, say तुम लोग. And a person who tells you “तुम कहो” is inviting you in.' },
      { say: 'What if you slip? Say sorry and carry on: “माफ़ कीजिए, ग़लती हो गई.” Hindi speakers forgive learners fast, but they notice the effort.' },
      { phrase: { text: 'माफ़ कीजिए, ग़लती हो गई', say: 'māf kījie, ġalatī ho gaī · maaf kee-jee-eh, gha-luh-tee ho ga-ee', means: 'Sorry, I made a mistake' } },
      { speak: { text: 'माफ़ कीजिए, ग़लती हो गई', say: 'māf kījie, ġalatī ho gaī · maaf kee-jee-eh, gha-luh-tee ho ga-ee', means: 'Sorry, I made a mistake' } },
      { listen: { text: 'तू कहाँ जा रहा है?', ask: 'Who is probably speaking to whom?', replies: ['A parent to a small child, or one close friend to another', 'A student to a professor', 'A shopkeeper to a new customer'], right: 0, why: 'तू and the bare ending रहा है mark the closest bond. A student to a professor, or a shop to a customer, would use आप: आप कहाँ जा रहे हैं?' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How are you? (to an older woman, politely)', accept: [...dv('आप कैसी हैं', 'आप कैसी हैं?', 'आप कैसी हैँ'), ...rom(AAP, 'kaisi|kaisee', HAIN)], hint: 'aap kaisi …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What are you doing? (to a friend your age, using तुम)', accept: [...dv('तुम क्या कर रहे हो', 'तुम क्या कर रही हो', 'तुम क्या कर रहे हो?', 'तुम क्या कर रही हो?'), ...rom('tum', KYA, 'kar', 'rahe|rahi', 'ho')], hint: 'tum kya kar … ho?' } },
      { note: { prompt: 'Write the three Hindi words for “you.” Beside each, name one real person you would use it for and why.', example: 'आप — my teacher. तुम — my classmate. तू — my little cousin.' } },
      { pause: PAUSE },
    ],
    recap: [
      'तू is for the very closest, तुम for friends and equals, आप for respect. When unsure, use आप.',
      'The verb follows: तू जाता है, तुम जाते हो, आप जाते हैं; तू जाएगा, तुम जाओगे, आप जाएँगे.',
      'Commands: बैठ (तू), बैठो (तुम), बैठिए (आप). “Your”: तेरा, तुम्हारा, आपका. “To you”: तुझे, तुम्हें, आपको.',
      'If you slip, say “माफ़ कीजिए, ग़लती हो गई.” A polite repair matters more than perfect grammar.',
    ],
    words: [
      { term: 'तू (tū)', means: 'you (very close, or God in prayer)', say: 'too' },
      { term: 'तुम (tum)', means: 'you (friendly, equal)', say: 'toom' },
      { term: 'आप (āp)', means: 'you (respectful)', say: 'aap' },
      { term: 'तेरा (terā)', means: 'your (to तू)', say: 'tay-raa' },
      { term: 'तुम्हारा (tumhārā)', means: 'your (to तुम)', say: 'toom-haa-raa' },
      { term: 'आपका (āpkā)', means: 'your (to आप)', say: 'aap-kaa' },
      { term: 'बैठिए (baiṭhie)', means: 'please sit (to आप)', say: 'bai-thi-eh' },
      { term: 'अजनबी (ajnabī)', means: 'stranger', say: 'uj-nuh-bee' },
      { term: 'बुज़ुर्ग (buzurg)', means: 'an elder', say: 'bu-zoorg' },
      { term: 'सम्मान (sammān)', means: 'respect', say: 'sum-maan' },
      { term: 'माफ़ कीजिए (māf kījie)', means: 'excuse me, sorry', say: 'maaf kee-jee-eh' },
      { term: 'ग़लती (ġalatī)', means: 'a mistake', say: 'gha-luh-tee' },
    ],
    homework: {
      deed: 'Pick the right “you” for 10 real people and say a line to each',
      how: 'Write a list of ten real people: a grandparent, a friend, a teacher, a neighbor, a younger cousin, a cashier. Beside each, write तू, तुम or आप. Then write one Hindi question for each with the right verb, for example “आप कैसे हैं?” or “तुम कहाँ जा रहे हो?”, and say all ten aloud. Check each verb ending against today’s table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind302-2',
    title: 'Respect in grammar: जी, plural verbs, भैया, दीदी, आंटी',
    minutes: 14,
    goals: [
      'Use जी after a name or title, and as a polite “yes” and “pardon?”',
      'Use the plural verb for one respected person: मेरे पिताजी आ रहे हैं',
      'Address people with भैया, दीदी, आंटी, अंकल and the family titles',
    ],
    steps: [
      {
        say: 'नमस्ते. Last lesson was about “you.” Today is about everyone else: how Hindi speaks of and to people it respects. It lives in three places.',
        board: {
          title: 'HIND 302 · Respect lives in three places',
          lines: [
            '1  a small word: जी',
            '2  the verb: plural for one respected person',
            '3  the title: भैया, दीदी, आंटी, अंकल',
          ],
        },
      },
      {
        say: 'जी is a little cushion. Put it after a name or a title. On its own it means “yes, sir” or “yes, ma’am,” and, when someone calls you, “yes?”',
        board: {
          title: 'जी',
          lines: [
            'गुप्ता जी · पिताजी · माताजी',
            'जी हाँ — yes (polite)   ·   जी नहीं — no (polite)',
            'जी? — Yes? / Pardon? (when called)',
            'Never add जी to your own name',
          ],
        },
      },
      { phrase: { text: 'जी हाँ, बिल्कुल', say: 'jī hāṅ, bilkul · jee haa(n), bil-kool', means: 'Yes, of course (polite)' } },
      { phrase: { text: 'जी नहीं, धन्यवाद', say: 'jī nahīṅ, dhanyavād · jee na-hee(n), dhun-yuh-vaad', means: 'No, thank you (polite)' } },
      { say: 'Answer a call with जी?, “yes, I’m listening.” A bare हाँ to an elder can sound abrupt, and जी fixes it. A polite “yes” is जी हाँ.' },
      {
        say: 'Now the verb. For a friend, वह आ रहा है. For one respected person, Hindi uses the plural: वे आ रहे हैं. A mother is feminine plural: आ रही हैं.',
        board: {
          title: 'One person, plural verb',
          lines: [
            'मेरा भाई आ रहा है।          (a brother)',
            'मेरे पिताजी आ रहे हैं।       (a respected father)',
            'मेरी बहन आ रही है।          (a sister)',
            'मेरी माँ आ रही हैं।          (a respected mother)',
          ],
        },
      },
      { say: 'Look at “my.” It is मेरे, plural, with पिताजी, and the verb is हैं, not है. The whole sentence agrees in the plural. That is what makes it respectful.' },
      { say: 'The plural also works for “he” and “she” about a respected person: वे कहाँ हैं? You know वे as “they.” For an elder it also means one person.' },
      { phrase: { text: 'मेरे पिताजी घर पर हैं', say: 'mere pitājī ghar par haiṅ · may-reh pi-taa-jee ghur pur hai(n)', means: 'My father is at home' } },
      { speak: { text: 'मेरे पिताजी घर पर हैं', say: 'mere pitājī ghar par haiṅ · may-reh pi-taa-jee ghur pur hai(n)', means: 'My father is at home' } },
      { phrase: { text: 'माँ बाज़ार गई हैं', say: 'māṅ bāzār gaī haiṅ · maa(n) baa-zaar ga-ee hai(n)', means: 'Mother has gone to the market' } },
      {
        check: {
          ask: 'Which sentence is correct and respectful about a grandmother?',
          replies: ['मेरी दादी जी आ रही है', 'मेरी दादी जी आ रही हैं', 'मेरे दादी जी आ रहा है'],
          right: 1,
          why: 'दादी जी is feminine, so आ रही, and respect adds the plural हैं. The others keep a singular है, or mix masculine endings onto a feminine word.',
        },
      },
      {
        say: 'Titles next. भैया is an older brother, and any man a little older than you. दीदी is the same for a woman. आंटी and अंकल are for your parents’ age.',
        board: {
          title: 'Names for people',
          lines: [
            'भैया / दीदी — older brother / sister, and others like them',
            'अंकल / आंटी — someone of a parent’s age',
            'बेटा / बेटी — a younger person, warmly',
            'सर / मैडम — teachers, bosses, officials',
            'चाचा · मामा · दादा · नाना · बुआ · मौसी',
          ],
        },
      },
      { say: 'At work, use a surname plus जी: शर्मा जी. Use first names only for people your age or younger. Teachers and bosses are सर or मैडम.' },
      { say: 'Shopkeepers, drivers and waiters are often called भैया, and a woman at the counter दीदी. It sounds warm and a bit familial. It is polite, not casual.' },
      {
        check: {
          ask: 'A woman a few years older than you serves you at a shop. What is a warm, polite way to call her?',
          replies: ['दीदी', 'बेटी', 'आंटी'],
          right: 0,
          why: 'दीदी is the warm word for a woman a little older than you. बेटी is what an elder calls a girl, and आंटी fits a parent’s age.',
        },
      },
      { phrase: { text: 'भैया, ज़रा सुनिए', say: 'bhaiyā, zarā sunie · bhai-yaa, zuh-raa su-ni-eh', means: 'Excuse me, brother, please listen' } },
      { speak: { text: 'भैया, ज़रा सुनिए', say: 'bhaiyā, zarā sunie · bhai-yaa, zuh-raa su-ni-eh', means: 'Excuse me, brother, please listen' } },
      { speak: { text: 'दीदी, यह कितने का है?', say: 'dīdī, yah kitne kā hai? · dee-dee, yuh kit-neh kaa hai', means: 'Sister, how much is this?' } },
      { say: 'Hindi family words are exact, and a good guest knows them. Your father’s side and your mother’s side have different words. Let’s check at the table.' },
      {
        lab: {
          title: 'The family chart: what do you call whom?',
          at: 0,
          intro: 'Come to the demonstration table. A family tree is laid out in cards, with a Hindi word under each person. Find the right one.',
          steps: [
            {
              do: 'Find your father’s younger brother',
              ask: 'What do you call him?',
              replies: ['चाचा', 'मामा', 'नाना'],
              right: 0,
              why: 'Your father’s younger brother is चाचा, and his wife is चाची. An older brother of your father is ताऊ.',
            },
            {
              do: 'Find your mother’s sister',
              ask: 'What do you call her?',
              replies: ['बुआ', 'मौसी', 'चाची'],
              right: 1,
              why: 'Your mother’s sister is मौसी. बुआ is your father’s sister, and चाची is the wife of your father’s younger brother.',
            },
            {
              do: 'Find your father’s sister',
              ask: 'What do you call her?',
              replies: ['मामी', 'चाची', 'बुआ'],
              right: 2,
              why: 'Your father’s sister is बुआ. मामी is the wife of your mother’s brother (मामा).',
            },
            {
              do: 'A woman of your mother’s age sits beside you on a bus',
              ask: 'You do not know her. What do you call her?',
              replies: ['आंटी', 'दीदी', 'बेटी'],
              right: 0,
              why: 'आंटी is the usual polite title for a woman of a parent’s age. दीदी fits a woman a little older than you, and बेटी is what an elder calls a young girl.',
            },
          ],
          record: 'Draw your own family tree and write the Hindi title under each person.',
          after: 'Every relation has its own word. A guest who gets them right makes a family smile.',
        },
      },
      { say: 'Count the signals in one sentence: आपके दादा जी कैसे हैं? आप, a title, जी and the plural हैं. Four signs of respect, and it still sounds natural.' },
      { say: 'Now you can answer a classic question. “आपके पिताजी कैसे हैं?” asks after your father. It is the polite plural all the way: आपके, हैं.' },
      { listen: { text: 'मेरे पिताजी आज बाहर गए हैं', ask: 'What did you hear?', replies: ['My father has gone out today', 'My father came home today', 'My father is sleeping today'], right: 0, why: 'गए हैं, “have gone,” is the plural form of respect, with मेरे to match. The sentence is about पिताजी, a respected person.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): My mother is coming. (with respect)', accept: [...dv('मेरी माँ आ रही हैं', 'मेरी माँ आ रही हैं।', 'मेरी माँ आ रही हैँ', 'मेरी माता जी आ रही हैं', 'मेरी माताजी आ रही हैं', 'मेरी मम्मी आ रही हैं', 'माँ आ रही हैं'), ...rom('meri|meree', 'maa|ma|maan|maa|mataji', 'aa', 'rahi|rahee', HAIN), ...rom('maa|ma|maan', 'aa', 'rahi|rahee', HAIN)], hint: 'meri maa aa rahi …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Brother, please listen.', accept: [...dv('भैया, सुनिए', 'भैया ज़रा सुनिए', 'भैया, ज़रा सुनिए', 'भैया सुनिए', 'भइया सुनिए'), ...rom('bhaiya|bhaiyya', 'zara|jara', 'suniye|sunie|suniyay'), ...rom('bhaiya|bhaiyya', 'suniye|sunie|suniyay')], hint: 'bhaiya, zara …' } },
      { explain: { ask: 'In your own words: how does Hindi show respect when you talk about one elder, like a grandmother?', look: ['plural', 'हैं', 'जी', 'title', 'दादी'], model: 'It adds जी or a title, like दादी जी, and it puts the verb in the plural, so मेरी दादी जी आ रही हैं, with हैं and not है. “My” changes too for a man: मेरे दादा जी आ रहे हैं.' } },
      { pause: PAUSE },
    ],
    recap: [
      'जी follows a name or title (गुप्ता जी, पिताजी). Alone: जी हाँ, जी नहीं, and जी? for “yes?”. Never add it to yourself.',
      'One respected person takes the plural verb: मेरे पिताजी आ रहे हैं, मेरी माँ आ रही हैं. है becomes हैं.',
      'भैया and दीदी are for people a little older, अंकल and आंटी for a parent’s age, बेटा and बेटी for the young, सर and मैडम for teachers.',
      'Family words are exact: चाचा and बुआ on the father’s side, मामा and मौसी on the mother’s, दादा and नाना for the grandfathers.',
    ],
    words: [
      { term: 'जी (jī)', means: 'a polite particle; yes (sir/ma’am)', say: 'jee' },
      { term: 'पिताजी (pitājī)', means: 'father (respectful)', say: 'pi-taa-jee' },
      { term: 'भैया (bhaiyā)', means: 'older brother; a man a little older', say: 'bhai-yaa' },
      { term: 'दीदी (dīdī)', means: 'older sister; a woman a little older', say: 'dee-dee' },
      { term: 'आंटी (āṅṭī)', means: 'aunty; a woman of a parent’s age', say: 'aan-tee' },
      { term: 'अंकल (aṅkal)', means: 'uncle; a man of a parent’s age', say: 'un-kul' },
      { term: 'बेटा / बेटी (beṭā / beṭī)', means: 'son, daughter; a younger person', say: 'bay-taa / bay-tee' },
      { term: 'चाचा (chācā)', means: 'father’s younger brother', say: 'chaa-chaa' },
      { term: 'मामा (māmā)', means: 'mother’s brother', say: 'maa-maa' },
      { term: 'दादी (dādī)', means: 'father’s mother, grandmother', say: 'daa-dee' },
      { term: 'नाना (nānā)', means: 'mother’s father, grandfather', say: 'naa-naa' },
      { term: 'बुआ (buā)', means: 'father’s sister', say: 'bu-aa' },
      { term: 'मौसी (mausī)', means: 'mother’s sister', say: 'mau-see' },
      { term: 'सुनिए (sunie)', means: 'please listen', say: 'su-ni-eh' },
    ],
    homework: {
      deed: 'Write six sentences about your family in respectful Hindi',
      how: 'Write six Hindi sentences about six relatives. At least three must be about elders, with जी or a title and the plural verb, for example “मेरे दादा जी बाग़ में हैं.” Then draw the family tree on one page, with each person’s Hindi title under their name, and ask a family member to check your tree for mistakes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind302-3',
    title: 'Guests, chai and festivals: offering, refusing, insisting',
    minutes: 14,
    goals: [
      'Offer food and drink, and accept or refuse as a guest would',
      'Insist warmly as a host, and praise the food',
      'Greet people at a festival with the right words',
    ],
    steps: [
      {
        say: 'नमस्ते. Today’s lesson is less grammar and more manners. There is a Sanskrit saying: अतिथि देवो भव. The guest is like a god. Hosts take it seriously.',
        board: {
          title: 'HIND 302 · The guest',
          lines: [
            'अतिथि देवो भव — the guest is like a god',
            'First comes water: पानी',
            'Then chai and something to eat',
            'The guest refuses once, the host insists',
          ],
        },
      },
      { say: 'In many homes you take off your shoes at the door, and a box of sweets (मिठाई) is a good gift. Check what others do, and follow the family’s lead.' },
      {
        say: 'A host offers with the future: आप क्या लेंगे? It sounds plain, but लेंगे is the polite “will you have.” You can offer “this or that.”',
        board: {
          title: 'Offering',
          lines: [
            'आइए, बैठिए।   Come in, sit down.',
            'पानी लेंगे?   Will you have water?',
            'आप चाय लेंगे या कॉफ़ी?   Tea or coffee?',
            'थोड़ा और लीजिए।   Have a little more.',
          ],
        },
      },
      { phrase: { text: 'आप चाय लेंगे या कॉफ़ी?', say: 'āp chāy leṅge yā kāfī? · aap chaay lay(n)-geh yaa kaa-fee', means: 'Will you have tea or coffee?' } },
      { speak: { text: 'आइए, बैठिए', say: 'āie, baiṭhie · aa-ee-eh, bai-thi-eh', means: 'Come in, sit down' } },
      {
        say: 'With extra helpings and sweets, a guest often says “no” first, politely. The host knows this and insists. After two or three rounds, you accept.',
        board: {
          title: 'Refusing, and insisting',
          lines: [
            'नहीं-नहीं, रहने दीजिए।   No, no, please don’t trouble.',
            'बस, बहुत है।   That’s plenty.',
            'तकल्लुफ़ मत कीजिए।   Don’t stand on ceremony.',
            'थोड़ी चाय तो लीजिए।   Do take a little tea.',
            'मेरा पेट भर गया है।   I’m full.',
          ],
        },
      },
      { phrase: { text: 'नहीं-नहीं, रहने दीजिए', say: 'nahīṅ-nahīṅ, rahne dījie · na-hee(n) na-hee(n), reh-nay dee-jee-eh', means: 'No, no, please don’t trouble yourself' } },
      { speak: { text: 'नहीं-नहीं, रहने दीजिए', say: 'nahīṅ-nahīṅ, rahne dījie · na-hee(n) na-hee(n), reh-nay dee-jee-eh', means: 'No, no, please don’t trouble yourself' } },
      { say: 'The little words do the work. तो means “at least” and softens. ना is a gentle plea: लीजिए ना, “do take it.” Hosts use them to insist without pushing.' },
      { say: 'Chai is usually brewed with milk and sugar, often with ginger or cardamom. The host asks: चीनी कितनी? How much sugar? Answer कम, ज़्यादा or बिना चीनी.' },
      { phrase: { text: 'थोड़ी चाय तो लीजिए', say: 'thoṛī chāy to lījie · tho-ree chaay to lee-jeh', means: 'Do take a little tea' } },
      { say: 'बस means “enough, stop.” A guest says it with a raised hand: बस, बस. “ज़रा सा” is “just a little”: ज़रा सी चाय, please.' },
      {
        check: {
          ask: 'You say “नहीं-नहीं, रहने दीजिए.” The host answers “थोड़ी तो लीजिए!” What is she doing?',
          replies: ['Insisting warmly', 'Asking you to leave', 'Asking the price'],
          right: 0,
          why: 'थोड़ी तो लीजिए is “do take at least a little.” In this custom the refusal is expected, and the insistence is a kindness.',
        },
      },
      {
        say: 'Praise the food. A host’s greatest reward is a clean plate and a kind word. And when you really are full, say so kindly and with a compliment.',
        board: {
          title: 'Praising, and being full',
          lines: [
            'खाना बहुत स्वादिष्ट था।   The food was delicious.',
            'मज़ा आ गया!   That was a delight!',
            'आपके हाथ का खाना   food from your hand (a big compliment)',
            'सच में, मेरा पेट भर गया है।   Really, I’m full.',
          ],
        },
      },
      { phrase: { text: 'मज़ा आ गया!', say: 'mazā ā gayā! · muh-zaa aa ga-yaa', means: 'That was wonderful! (it was a delight)' } },
      {
        check: {
          ask: 'You are full after the third helping. Which is the kind way to say so?',
          replies: ['यह खाना अच्छा नहीं है', 'सच में, पेट भर गया है, खाना बहुत स्वादिष्ट था', 'मुझे भूख लगी है'],
          right: 1,
          why: 'Thank the cook and say you are full, together. The first line insults the food, and the third says you are hungry.',
        },
      },
      {
        say: 'Festivals next. Each has its own greeting, and there is one stock answer for all of them: आपको भी, “to you too.”',
        board: {
          title: 'Festival greetings',
          lines: [
            'दिवाली — lamps and sweets · दिवाली की शुभकामनाएँ',
            'होली — colors · होली की शुभकामनाएँ',
            'ईद — ईद मुबारक!',
            'जन्मदिन मुबारक! · बधाई हो!   Happy birthday! Congratulations!',
            'Reply: आपको भी!   To you too!',
          ],
        },
      },
      { say: 'Diwali, the festival of lamps, is usually in October or November. Holi, the festival of colors, is in late winter or spring. Check each year.' },
      { phrase: { text: 'आपको दिवाली की शुभकामनाएँ', say: 'āpko divālī kī śubhkāmnāeṅ · aap-ko di-vaa-lee kee shubh-kaam-naa-eh(n)', means: 'Best wishes for Diwali to you' } },
      { phrase: { text: 'ईद मुबारक!', say: 'īd mubārak! · eed mu-baa-ruk', means: 'Happy Eid!' } },
      { speak: { text: 'आपको भी!', say: 'āpko bhī! · aap-ko bhee', means: 'To you too!' } },
      { say: 'In many families, a younger person greets an elder first and may touch the elder’s feet as respect. Follow the family’s lead. A smile is never wrong.' },
      { say: 'Aunty is waiting on the swing with a tray of tea and sweets. This is the real exam. Remember: for second helpings, refuse once, then accept.' },
      {
        lab: {
          title: 'Tea and sweets on the swing',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has laid out tea and sweets. She is the host and you are the guest, and she will not take a first no.',
          steps: [
            { do: 'Sit on the swing', see: 'Before you say a word, Aunty puts a glass of water in your hand. This is the first welcome in many homes: take it with thanks.' },
            {
              do: 'Aunty asks: “चाय लेंगे?”',
              ask: 'You would like some tea. Which is a warm answer?',
              replies: ['जी, थोड़ी चाय दीजिए', 'जी नहीं, चाय अच्छी नहीं है', 'मुझे चाय नहीं चाहिए'],
              right: 0,
              why: 'A small “yes” to the first cup is welcome: जी, and a little please. The ritual “no” is for extra helpings. The other two are blunt, and the second insults the tea.',
            },
            {
              do: 'She offers a second sweet, but you are full',
              ask: 'What do you say the first time?',
              replies: ['ठीक है, दो और दीजिए', 'मुझे यह पसंद नहीं', 'नहीं-नहीं, बस बहुत है'],
              right: 2,
              why: 'The first answer is a polite “no, no, that’s plenty.” She will insist, and you will accept or refuse again with thanks.',
            },
            {
              do: 'She insists: “अरे, एक और लीजिए ना!”',
              ask: 'You truly cannot eat more. What is the kind way to end it?',
              replies: ['नहीं चाहिए, मैंने कहा', 'बहुत स्वादिष्ट है, पर सच में पेट भर गया है', 'अब बस! मुझे मत दीजिए'],
              right: 1,
              why: 'Praise first, then say you are full. The other two are sharp, and a sharp “no” is rude in any home.',
            },
          ],
          record: 'Write how guests are welcomed in your home, and one difference from what you saw here.',
          after: 'You refused once, accepted, and praised. That is a perfect guest, and Aunty knows it.',
        },
      },
      { listen: { text: 'आपको होली की शुभकामनाएँ', ask: 'Which festival is she greeting you for?', replies: ['Eid', 'Holi', 'A birthday'], right: 1, why: 'होली की शुभकामनाएँ is “best wishes for Holi.” Eid is ईद मुबारक, and a birthday is जन्मदिन मुबारक.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Will you have tea? (polite)', accept: [...dv('आप चाय लेंगे', 'आप चाय लेंगे?', 'आप चाय लेंगी', 'आप चाय लेंगी?', 'चाय लेंगे', 'चाय लेंगे?'), ...rom(AAP, 'chai|chay|chaay', 'lenge|lengi|lengee'), ...rom('chai|chay|chaay', 'lenge|lengi')], hint: 'aap chai …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): No, no, please don’t trouble yourself.', accept: [...dv('नहीं-नहीं, रहने दीजिए', 'नहीं नहीं, रहने दीजिए', 'नहीं नहीं रहने दीजिए', 'नहीं-नहीं रहने दीजिए', 'नहीं नहीं, रहने दीजिये'), ...rom(NAHI, NAHI, 'rahne|rehne', 'dijiye|dijie|deejiye')], hint: 'nahin nahin, rahne …' } },
      { note: { prompt: 'In Hindi, write what you say as a guest to refuse a third helping, and what you say as a host to insist. Use तो or ना.', example: 'नहीं-नहीं, बस बहुत है। / अरे, थोड़ी तो लीजिए ना!' } },
      { pause: PAUSE },
    ],
    recap: [
      'A host offers with आप क्या लेंगे? and insists with तो and ना: थोड़ी चाय तो लीजिए. A guest’s first no to extra food (नहीं-नहीं, रहने दीजिए) is polite.',
      'Praise the food (बहुत स्वादिष्ट, मज़ा आ गया) and say you are full kindly: सच में, पेट भर गया है.',
      'Festival greetings: दिवाली की शुभकामनाएँ, होली की शुभकामनाएँ, ईद मुबारक, जन्मदिन मुबारक. The reply is आपको भी.',
      'Customs vary by family. Check what others do, and a polite smile and a kind word are never wrong.',
    ],
    words: [
      { term: 'मेहमान (mehmān)', means: 'guest', say: 'meh-maan' },
      { term: 'अतिथि (atithi)', means: 'guest (formal, Sanskrit-based)', say: 'uh-ti-thi' },
      { term: 'मिठाई (miṭhāī)', means: 'sweets', say: 'mi-thaa-ee' },
      { term: 'तकल्लुफ़ (takalluf)', means: 'formality, ceremony', say: 'tuh-kul-luf' },
      { term: 'पेट (peṭ)', means: 'stomach', say: 'pet' },
      { term: 'स्वादिष्ट (svādiṣṭ)', means: 'delicious', say: 'svaa-disht' },
      { term: 'शुभकामना (śubhkāmnā)', means: 'good wishes', say: 'shubh-kaam-naa' },
      { term: 'बधाई (badhāī)', means: 'congratulations', say: 'buh-dhaa-ee' },
      { term: 'मुबारक (mubārak)', means: 'blessed; “happy” in a greeting', say: 'mu-baa-ruk' },
      { term: 'त्योहार (tyohār)', means: 'festival', say: 'tyo-haar' },
      { term: 'दिवाली (divālī)', means: 'Diwali, the festival of lamps', say: 'di-vaa-lee' },
      { term: 'होली (holī)', means: 'Holi, the festival of colors', say: 'ho-lee' },
      { term: 'ईद (īd)', means: 'Eid', say: 'eed' },
      { term: 'आपको भी (āpko bhī)', means: 'to you too', say: 'aap-ko bhee' },
    ],
    homework: {
      deed: 'Write and act out a Hindi host-and-guest scene, 8 lines long',
      how: 'Write an eight-line Hindi dialogue between a host and a guest: a welcome, an offer, a first refusal, an insistence, an acceptance and a compliment, and a goodbye. Use तो or ना at least twice and a polite आप throughout. Read it aloud, playing both parts. If you know a Hindi speaker, try the first three lines on them and ask if it sounded right.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind302-4',
    title: 'Hindi, Urdu and “Hinglish”: how people really mix them',
    minutes: 13,
    goals: [
      'Explain how Hindi and Urdu are alike in speech and different in script and formal words',
      'Recognize and use everyday words from Persian-Arabic and English inside Hindi',
      'Follow mixed speech (Hinglish) and know when to speak fuller Hindi',
    ],
    steps: [
      {
        say: 'नमस्ते! This is the last lesson, and the most honest. Real people do not speak the Hindi of a textbook. They mix it, and they mix it on purpose.',
        board: {
          title: 'HIND 302 · How people really talk',
          lines: [
            'Hindi and Urdu: the same everyday speech',
            'Hindi + English: Hinglish',
            'Which words you pick says who you are with',
          ],
        },
      },
      { say: 'In everyday speech Hindi and Urdu are very close. “कैसे हो?” and “कहाँ जा रहे हो?” are the same in both. Speakers understand each other easily.' },
      { say: 'They part in two places. Script: Devanagari, or an Arabic-based one for Urdu. Formal words: Hindi reaches for Sanskrit, Urdu for Persian and Arabic.' },
      {
        say: 'You met this in HIND 301. Here are four more pairs, Hindi formal on the left, Urdu-leaning on the right. In daily life, speakers use both kinds.',
        board: {
          title: 'Two ways to say it',
          lines: [
            'प्रश्न / सवाल — question',
            'आशा / उम्मीद — hope',
            'विचार / ख़याल — thought, opinion',
            'कारण / वजह — reason',
            'Everyday talk uses both, as the mood needs',
          ],
        },
      },
      { say: 'Greetings tell you something. Many Hindi speakers say नमस्ते, many Urdu speakers आदाब. But a greeting is not a label. Answer in kind, warmly.' },
      { say: 'Urdu is written right to left in an Arabic-based script. A Hindi reader must learn it to read it, so the spoken word is the common ground.' },
      { phrase: { text: 'अपना ख़याल रखिए', say: 'apnā khayāl rakhie · up-naa kha-yaal rukh-i-eh', means: 'Take care of yourself' } },
      { phrase: { text: 'आपकी बड़ी मेहरबानी', say: 'āpkī baṛī mehrbānī · aap-kee bu-ree meh-ruh-baa-nee', means: 'That is very kind of you' } },
      { speak: { text: 'अपना ख़याल रखिए', say: 'apnā khayāl rakhie · up-naa kha-yaal rukh-i-eh', means: 'Take care of yourself' } },
      {
        say: 'Now Hinglish: Hindi grammar with English words dropped in. Most urban speakers do it all day, and nobody stops to notice.',
        board: {
          title: 'Hinglish in action',
          lines: [
            'मेरा फ़ोन बंद हो गया।',
            'मैं ऑफ़िस जा रहा हूँ।',
            'लंच कर लिया?   (कर लिया: HIND 301)',
            'ट्रेन दस मिनट लेट है।',
            'प्लीज़ ईमेल भेज दो।',
          ],
        },
      },
      { say: 'English nouns get a Hindi gender by habit. फ़ोन and टिकट are masculine: फ़ोन आया. बस and ट्रेन are feminine: ट्रेन आई. If unsure, copy what you hear.' },
      { say: 'English verbs come in with करना or होना: फ़ोन करना, ऑर्डर करना, लेट होना. The English word is a noun or adjective; Hindi does the verb work.' },
      { phrase: { text: 'ट्रेन दस मिनट लेट है', say: 'ṭren das miniṭ leṭ hai · train dus mi-nit let hai', means: 'The train is ten minutes late' } },
      { phrase: { text: 'मैंने तुम्हें फ़ोन किया था', say: 'maiṅne tumheṅ fon kiyā thā · mai(n)-nay toom-heh(n) fon ki-yaa taa', means: 'I phoned you' } },
      { speak: { text: 'ट्रेन दस मिनट लेट है', say: 'ṭren das miniṭ leṭ hai · train dus mi-nit let hai', means: 'The train is ten minutes late' } },
      { speak: { text: 'मैंने तुम्हें फ़ोन किया था', say: 'maiṅne tumheṅ fon kiyā thā · mai(n)-nay toom-heh(n) fon ki-yaa taa', means: 'I phoned you' } },
      {
        check: {
          ask: 'Which sentence puts an English word into Hindi with करना?',
          replies: ['मैं कल तुम्हें बुलाऊँगा', 'मैं कल तुम्हें फ़ोन करूँगा', 'मैं कल तुम्हें देखूँगा'],
          right: 1,
          why: 'फ़ोन is the English noun, and करूँगा is the Hindi verb: “I will phone you.” The other two use plain Hindi verbs.',
        },
      },
      {
        check: {
          ask: 'Which pair gives the Sanskrit-based word first and the Urdu-leaning word second?',
          replies: ['वजह / कारण', 'विचार / ख़याल', 'उम्मीद / आशा'],
          right: 1,
          why: 'विचार is Sanskrit-based and ख़याल Persian-Arabic. In the other two pairs the order is reversed.',
        },
      },
      {
        say: 'When to mix? With friends, at work, on TV and in film songs, mix freely. In a formal speech or a letter to an elder, speak fuller Hindi.',
        board: {
          title: 'How much to mix',
          lines: [
            'Friends, work, texts: mix freely',
            'Elders you have just met: lean on आप and fuller Hindi',
            'Speeches, letters, notices: formal words (HIND 301)',
            'If you forget a word, an English one is fine',
          ],
        },
      },
      { say: 'Do not invent Hindi words for English things. No one says “लौहपथगामिनी” for a train in daily life. Use ट्रेन, and save your effort for the grammar.' },
      { say: 'Film writers mix on purpose. Come to the poster wall and read Imran’s taglines. Count which words are English and which are Persian-Arabic.' },
      {
        lab: {
          title: 'Mixed-up taglines on the poster wall',
          at: 2,
          intro: 'Come to the posters. Imran has painted taglines for three imaginary films. Each mixes the stocks, as real taglines do.',
          steps: [
            {
              do: 'Read the first tagline: “दिल की बात, म्यूज़िक के साथ”',
              ask: 'Which word is English?',
              replies: ['दिल', 'बात', 'म्यूज़िक'],
              right: 2,
              why: 'म्यूज़िक is “music,” spelled by ear. दिल (heart) is Persian-Arabic, and बात (matter, talk) is the everyday core.',
            },
            {
              do: 'Read the second: “ट्रेन में शुरू हुई एक लव स्टोरी”',
              ask: 'How many English words are in it?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'ट्रेन, लव and स्टोरी: three English words in one Hindi frame. शुरू (begin) is Persian-Arabic, and the rest is the core.',
            },
            {
              do: 'Read the third: “ख़ुशी, ग़म और ढेर सारा म्यूज़िक”',
              ask: 'Which two words are Persian-Arabic?',
              replies: ['ख़ुशी and ग़म', 'ग़म and म्यूज़िक', 'ढेर and सारा'],
              right: 0,
              why: 'ख़ुशी (joy) and ग़म (sorrow) both carry the dot of Persian-Arabic words. म्यूज़िक is English, and ढेर सारा, “heaps,” is the core.',
            },
            { do: 'Read the credits line', see: 'Imran points: “For the credits I paint संगीत, not म्यूज़िक. The tagline is for friends, and the credits are for the record. Same poster, two registers.”' },
          ],
          record: 'Write a three-word tagline for your own life, mixing at least two stocks of words.',
          after: 'Two registers on one wall. You know how to read them both, and that is what these three classes were for.',
        },
      },
      { listen: { text: 'मेरा फ़ोन बंद हो गया है', ask: 'What did you hear?', replies: ['My phone has switched off', 'My phone was stolen', 'I bought a new phone'], right: 0, why: 'बंद हो गया है is “has gone off,” हो जाना for a change of state, with the English noun फ़ोन. A hundred percent Hinglish, and one hundred percent Hindi grammar.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The train is ten minutes late.', accept: [...dv('ट्रेन दस मिनट लेट है', 'ट्रेन दस मिनट लेट है।', 'ट्रेन दस मिनिट लेट है', 'रेल दस मिनट लेट है', 'रेल दस मिनिट लेट है'), ...rom('train|tren|rail', 'das|dus', 'minute|minat|minit|min', 'late|let', 'hai|h')], hint: 'train das minute … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will phone you tomorrow. (to a friend)', accept: [...dv('मैं तुम्हें कल फ़ोन करूँगा', 'मैं तुम्हें कल फ़ोन करूँगी', 'मैं कल तुम्हें फ़ोन करूँगा', 'मैं कल तुम्हें फ़ोन करूँगी', 'कल मैं तुम्हें फ़ोन करूँगा', 'कल मैं तुम्हें फ़ोन करूँगी', 'मैं तुम्हें कल फ़ोन करूंगा'), ...rom('main|mai|mein', 'tumhe|tumhen|tumhein', 'kal|kul', 'phone|fon|fone', 'karunga|karoonga|karungi|karoongi'), ...rom('main|mai|mein', 'kal|kul', 'tumhe|tumhen|tumhein', 'phone|fon|fone', 'karunga|karoonga|karungi|karoongi'), ...rom('kal|kul', 'main|mai|mein', 'tumhe|tumhen|tumhein', 'phone|fon|fone', 'karunga|karoonga|karungi|karoongi')], hint: 'main tumhe kal phone …' } },
      { explain: { ask: 'In your own words: how are Hindi and Urdu alike, how do they differ, and what does Hinglish add?', look: ['everyday', 'script', 'formal', 'Sanskrit', 'English'], model: 'In everyday speech they are very close, with the same grammar and common words. They differ in script, Devanagari or Arabic-based, and in formal words, from Sanskrit or from Persian and Arabic. Hinglish adds English words inside Hindi grammar.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Everyday Hindi and Urdu are very close. They part in script and in formal words (Sanskrit, or Persian and Arabic).',
      'Speakers use both kinds of words as the mood needs: प्रश्न / सवाल, आशा / उम्मीद, विचार / ख़याल, कारण / वजह.',
      'Hinglish keeps Hindi grammar and drops in English nouns: फ़ोन आया, ट्रेन आई. English verbs come in with करना or होना: फ़ोन करना, लेट हो जाना.',
      'Mix freely with friends, at work and in texts. With elders you have just met, and in writing, lean on आप and fuller Hindi.',
    ],
    words: [
      { term: 'ख़याल (khayāl)', means: 'thought, care', say: 'kha-yaal' },
      { term: 'मेहरबानी (mehrbānī)', means: 'kindness, favor', say: 'meh-ruh-baa-nee' },
      { term: 'उम्मीद (ummīd)', means: 'hope (everyday)', say: 'um-meed' },
      { term: 'आशा (āśā)', means: 'hope (formal)', say: 'aa-shaa' },
      { term: 'वजह (vajah)', means: 'reason (everyday)', say: 'va-jah' },
      { term: 'कारण (kāraṇ)', means: 'reason (formal)', say: 'kaa-run' },
      { term: 'आदाब (ādāb)', means: 'a respectful greeting, common among Urdu speakers', say: 'aa-daab' },
      { term: 'फ़ोन (fon)', means: 'phone', say: 'fon' },
      { term: 'ट्रेन (ṭren)', means: 'train', say: 'train' },
      { term: 'लेट (leṭ)', means: 'late', say: 'let' },
      { term: 'ऑर्डर (ordar)', means: 'order (ऑर्डर करना: to order)', say: 'or-dur' },
      { term: 'दिल (dil)', means: 'heart', say: 'dil' },
      { term: 'ग़म (ġam)', means: 'sorrow', say: 'gham' },
    ],
    homework: {
      deed: 'Collect 15 mixed words from real Hindi and mark each one’s source',
      how: 'Listen for ten minutes to a Hindi song, podcast or news clip, or read a page of Hindi chat or comments. Write down fifteen words you can recognize. Mark each: core, Sanskrit-based, Persian-Arabic or English. Then write five lines of Hinglish as you would text a friend, using at least two English nouns and one English-plus-करना verb, and read them aloud.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hind302-5',
    title: 'Practice: choosing and switching the “you”',
    minutes: 13,
    goals: [
      'Choose the right “you” for six realistic people in one day',
      'Keep the verb, the command and “your” in line with the “you” you chose',
      'Repair a wrong “you” once, politely, and move on',
    ],
    steps: [
      {
        say: 'नमस्ते. Unit 1 gave you the map of the three “you”s. Now you drive. Today is one ordinary day with six people, and you choose each time.',
        board: {
          title: 'HIND 302 · Practice: the right “you”',
          lines: [
            '1  Who is it? Age, role, how well you know them',
            '2  Pick: तू, तुम or आप',
            '3  Fit the verb, the command and “your”',
            '4  Check the pair before you speak',
          ],
        },
      },
      {
        say: 'Worked case. Your friend’s mother opens the door. She is an elder and nearly a stranger, so: आप, a plural verb and a title.',
        board: {
          title: 'Worked case: a friend’s mother',
          lines: [
            'आंटी, आप कैसी हैं?',
            'आपने खाना खा लिया?',
            'आपको चाय कैसी पसंद है?',
            'Everything agrees with आप: हैं, आपने, आपको',
          ],
        },
      },
      { phrase: { text: 'आंटी, आप कैसी हैं?', say: 'āṅṭī, āp kaisī haiṅ? · aan-tee, aap kai-see hai(n)', means: 'Aunty, how are you? (polite)' } },
      { say: 'The commonest slip is a mixed pair, like “आप कहाँ जा रहे हो.” People understand, but it sounds careless. Pick one “you” and keep every word in line.' },
      {
        check: {
          ask: 'Which question keeps the pair, speaking to someone you must respect?',
          replies: ['आप कहाँ जा रहे हो?', 'तुम कहाँ जा रहे हैं?', 'आप कहाँ जा रहे हैं?'],
          right: 2,
          why: 'आप goes with the plural हैं. The first puts a तुम ending (हो) on आप, and the second puts an आप ending (हैं) on तुम.',
        },
      },
      {
        say: 'The verb also matches the gender of the person you speak to. For a woman the past is आईं, not आए. Check the board.',
        board: {
          title: 'Past tense: three “you”s, two genders',
          lines: [
            'तू कब आया? (to a man)  ·  तू कब आई? (to a woman)',
            'तुम कब आए?  ·  तुम कब आईं?',
            'आप कब आए?  ·  आप कब आईं?',
            'Man: आया, आए   ·   Woman: आई, आईं',
            'आप always takes the plural form',
          ],
        },
      },
      { phrase: { text: 'आप कब आईं?', say: 'āp kab āīṅ? · aap kub aa-ee(n)', means: 'When did you come? (to a woman, politely)' } },
      { speak: { text: 'तुम कब आए?', say: 'tum kab āe? · toom kub aa-eh', means: 'When did you come? (to a male friend)' } },
      { say: 'Try it on yourself: say “आप कहाँ जा रहे हैं?” aloud. Hear the हैं at the end? That ending is your signal that you chose आप.' },
      { say: 'Possessives must match too. Your friend’s mother gets आपका नाम, आपकी माताजी. Your classmate gets तुम्हारा नाम, तुम्हारी बहन. Never mix them.' },
      { say: 'Most people in a day are आप: the landlord, the bank clerk, a friend’s parents. तुम is for the classmate and the close colleague.' },
      { say: 'In the present, तुम ends in हो and आप ends in हैं. That one small word is the quickest way to hear which “you” someone has chosen.' },
      { say: 'Families differ. In some homes a wife says आप to her husband, in others तुम. Follow your hosts, and if you cannot tell, ask: “मैं आपको क्या कहूँ?”' },
      { say: 'Sometimes a person invites you closer: “मुझे आप मत कहो, तुम कहो.” That is a gift. From then on use तुम with that person, and keep it.' },
      { phrase: { text: 'मुझे आप मत कहो, तुम कहो', say: 'mujhe āp mat kaho, tum kaho · mu-jheh aap mut ka-ho, toom ka-ho', means: 'Don’t call me āp, call me tum' } },
      {
        check: {
          ask: 'A coworker your age says, “मुझे आप मत कहो, तुम कहो.” What is the right thing to do?',
          replies: ['Switch to तुम with him from now on', 'Keep आप with him for ever', 'Switch to तू with him'],
          right: 0,
          why: 'He invited you to तुम, so use it. Going all the way to तू would be too familiar, and refusing the invitation can sound cold.',
        },
      },
      {
        say: 'If a wrong “you” slips out, repair it once and go on. Do not apologize five times; that is more awkward than the slip.',
        board: {
          title: 'Repairing a slip',
          lines: ['माफ़ कीजिए, ग़लती से तुम कह दिया।', 'Then say the sentence again with आप', 'One repair is enough. Smile, carry on.'],
        },
      },
      { phrase: { text: 'माफ़ कीजिए, ग़लती से तुम कह दिया', say: 'māf kījie, ġalatī se tum kah diyā · maaf kee-jee-eh, gha-luh-tee seh toom keh di-yaa', means: 'Sorry, I said tum by mistake' } },
      { speak: { text: 'माफ़ कीजिए, ग़लती से तुम कह दिया', say: 'māf kījie, ġalatī se tum kah diyā · maaf kee-jee-eh, gha-luh-tee seh toom keh di-yaa', means: 'Sorry, I said tum by mistake' } },
      { speak: { text: 'आपने खाना खा लिया?', say: 'āpne khānā khā liyā? · aap-neh khaa-naa khaa li-yaa', means: 'Have you eaten? (polite)' } },
      { say: 'Now the courtyard. Four people will walk by in the lab. For each, name the “you” first, then pick the line with the matching pair.' },
      {
        lab: {
          title: 'Four people, four “you”s',
          at: 1,
          intro: 'Come to the swing. Four people stop by in turn: a landlord, a classmate, a bank clerk and a friend. Pick the right line for each.',
          steps: [
            {
              do: 'Your landlord, a man twice your age',
              ask: 'You ask where he lives. Which line?',
              replies: ['तुम कहाँ रहते हो?', 'तू कहाँ रहता है?', 'आप कहाँ रहते हैं?'],
              right: 2,
              why: 'An older man you pay rent to gets आप with the plural रहते हैं. The other two are for a friend and for a child.',
            },
            {
              do: 'Your classmate Dev, about your age',
              ask: 'You ask if he has eaten. Which line?',
              replies: ['तुम खाना खाया?', 'तुमने खाना खाया?', 'आपने खाना खाया?'],
              right: 1,
              why: 'The ने rule of HIND 201 still holds: तुमने, then the verb follows the thing, खाना खाया. The first drops ने, and आपने is too formal for Dev.',
            },
            {
              do: 'A bank clerk, older than you, at the counter',
              ask: 'You ask her for the form. Which line?',
              replies: ['फ़ॉर्म दो', 'फ़ॉर्म दे', 'फ़ॉर्म दीजिए'],
              right: 2,
              why: 'A clerk you do not know gets आप, so the command is दीजिए. दो is for तुम and दे is for तू.',
            },
            {
              do: 'Your friend Meera arrives late',
              ask: 'You ask when she came, using तुम. Which line?',
              replies: ['तुम कब आए?', 'तुम कब आईं?', 'तुम कब आया?'],
              right: 1,
              why: 'The verb matches the woman you are speaking to: आईं. आए is for a man, and आया belongs to तू.',
            },
          ],
          record: 'Write the “you” you would use for each of the four people, and the verb you would put after it.',
          after: 'Good. Name the person, pick the “you”, then fit everything to it. That order never fails.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Where do you live? (to your landlord, politely)', accept: [...dv('आप कहाँ रहते हैं', 'आप कहाँ रहती हैं'), ...rom(AAP, 'kahan|kahaan', 'rehte|rahte|rehti|rahti', HAIN)], hint: 'aap kahan …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Did you eat? (to a friend your age, using तुम)', accept: [...dv('तुमने खाना खा लिया', 'तुमने खाना खाया', 'तुमने खा लिया', 'तुमने खाया'), ...rom('tumne', 'khana|khaana', 'kha liya|khaya'), ...rom('tumne', 'kha liya|khaya')], hint: 'tumne khana …' } },
      { listen: { text: 'आप कब आईं?', ask: 'Who is probably being spoken to?', replies: ['A woman, politely', 'A man, politely', 'A small child'], right: 0, why: 'आप with आईं is the polite “you” to a woman. For a man it would be आप कब आए?, and for a small child, तू कब आई?' } },
      { note: { prompt: 'Name three real people you meet this week. Beside each, write the “you” you would use and one question you would ask.', example: 'Landlord: आप. “आप कहाँ रहते हैं?” Classmate: तुम. “तुम कब आए?”' } },
      { pause: PAUSE },
    ],
    recap: [
      'Name the person first, then pick तू, तुम or आप, then fit the verb, the command and “your” to it. Never mix the pair.',
      'The past tense matches the listener’s gender too: तुम कब आए? to a man, तुम कब आईं? to a woman; आप is always plural.',
      'If someone says “मुझे आप मत कहो, तुम कहो,” switch to तुम and keep it.',
      'If a wrong “you” slips out, say “माफ़ कीजिए, ग़लती से तुम कह दिया” once, then say it again properly.',
    ],
    words: [
      { term: 'मकान मालिक (makān mālik)', means: 'landlord', say: 'mu-kaan maa-lik' },
      { term: 'सहकर्मी (sahkarmī)', means: 'coworker', say: 'seh-kur-mee' },
      { term: 'ग़लती से (ġalatī se)', means: 'by mistake', say: 'gha-luh-tee seh' },
      { term: 'मत (mat)', means: 'don’t (in a command)', say: 'mut' },
      { term: 'कब (kab)', means: 'when', say: 'kub' },
      { term: 'रहना (rahnā)', means: 'to live, to stay', say: 'ruh-naa' },
      { term: 'बदलना (badalnā)', means: 'to change', say: 'bu-dul-naa' },
      { term: 'फ़ॉर्म (fōrm)', means: 'form', say: 'form' },
      { term: 'लिया (liyā)', means: 'took (खा लिया: has eaten)', say: 'li-yaa' },
      { term: 'दोस्त (dost)', means: 'friend', say: 'dost' },
    ],
    homework: {
      deed: 'Write five questions in all three “you”s and say the आप ones aloud',
      how: '1) Write five questions you might ask someone: where do you live, did you eat, when did you come, what are you doing, how is your family. 2) Write each one three times, for तू, तुम and आप, with the right verb ending. 3) Underline every verb ending and check it against the board. 4) Record the five आप versions on your phone as a voice memo. Show the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hind302-6',
    title: 'Practice: talking about elders and colleagues politely',
    minutes: 13,
    goals: [
      'Turn a sentence about a friend into one about an elder',
      'Know when the plural verb does NOT appear (the ने rule)',
      'Ask after someone’s family and answer in kind',
    ],
    steps: [
      {
        say: 'नमस्ते. Last time you spoke TO people. Today you talk ABOUT them, which is where learners slip: the whole sentence must agree.',
        board: {
          title: 'HIND 302 · Practice: about other people',
          lines: [
            'friend:  मेरा दोस्त आ रहा है।',
            'elder:   मेरे चाचा जी आ रहे हैं।',
            'Three words move: मेरा→मेरे · रहा→रहे · है→हैं',
          ],
        },
      },
      { say: 'Say the elder sentence slowly. The “my,” the verb and the little है all move to the plural together. If one stays singular, the respect leaks out.' },
      { phrase: { text: 'मेरे चाचा जी आ रहे हैं', say: 'mere chāchā jī ā rahe haiṅ · may-reh chaa-chaa jee aa ru-heh hai(n)', means: 'My uncle is coming (respectfully)' } },
      { say: 'A woman works the same way, with feminine endings. “मेरी दोस्त आ रही है” becomes “मेरी बुआ जी आ रही हैं.” बुआ is your father’s sister.' },
      { phrase: { text: 'मेरी बुआ जी आ रही हैं', say: 'merī buā jī ā rahī haiṅ · may-ree bu-aa jee aa ru-hee hai(n)', means: 'My aunt (father’s sister) is coming' } },
      {
        check: {
          ask: 'Your boss is Mr. Sharma, a man. Which sentence is respectful and correct?',
          replies: ['शर्मा जी आ रहा है', 'शर्मा जी आ रही हैं', 'शर्मा जी आ रहे हैं'],
          right: 2,
          why: 'A man gets आ रहे (masculine plural) and हैं. The first is singular, and the second uses the feminine आ रही.',
        },
      },
      {
        say: 'Careful: with ने in the past, the verb follows the thing, not the person, so no plural shows. Respect lives in जी and the title.',
        board: {
          title: 'With ने, the verb follows the thing',
          lines: [
            'मेरे भाई ने खाना खाया।   (my brother ate)',
            'पिताजी ने खाना खाया है।',
            'दादी जी ने रोटी खाई है।',
            'खाना is masculine: खाया · रोटी is feminine: खाई',
          ],
        },
      },
      { say: 'So no “खाईं” for the grandmother here. The verb says खाई because रोटी is feminine. The respect is already in दादी जी.' },
      {
        check: {
          ask: 'Which is correct for “Father ate the meal”?',
          replies: ['पिताजी ने खाना खाया', 'पिताजी ने खाना खाए', 'पिताजी ने खाना खाईं'],
          right: 0,
          why: 'With ने the verb agrees with खाना, which is masculine singular: खाया. The plural खाए and the feminine खाईं both break the rule.',
        },
      },
      {
        say: 'Now the family question. Asking after someone’s family is how many conversations begin, and it is always in the polite plural.',
        board: {
          title: 'Asking after the family',
          lines: [
            'आपके पिताजी कैसे हैं?',
            'आपकी माताजी कैसी हैं?',
            'घर पर सब कैसे हैं?',
            'सब ठीक है, धन्यवाद। आप सुनाइए।',
          ],
        },
      },
      { phrase: { text: 'घर पर सब कैसे हैं?', say: 'ghar par sab kaise haiṅ? · ghur pur sub kai-seh hai(n)', means: 'How is everyone at home?' } },
      { speak: { text: 'आपकी माताजी कैसी हैं?', say: 'āpkī mātājī kaisī haiṅ? · aap-kee maa-taa-jee kai-see hai(n)', means: 'How is your mother? (polite)' } },
      { speak: { text: 'सब ठीक है, आप सुनाइए', say: 'sab ṭhīk hai, āp sunāie · sub theek hai, aap su-naa-ee-eh', means: 'All is well, and you? (what’s new with you)' } },
      { say: 'Answer for your own family the same way: “मेरी माँ ठीक हैं, मैं ठीक हूँ.” Plural हैं for your mother, plain हूँ for yourself.' },
      { say: 'सुनाइए means “tell me, go on.” It hands the talk back to the other person. Use it after you answer, or the conversation sits there like a stone.' },
      {
        say: 'At work, a surname plus जी is the safe choice. First name plus सर is common too. Watch what your colleagues do, and copy them.',
        board: {
          title: 'Names at work',
          lines: ['शर्मा जी — surname + जी (the safe choice)', 'सर / मैडम — a boss or a teacher', 'राहुल सर — first name + सर (common)', 'Never add जी to your own name'],
        },
      },
      { phrase: { text: 'शर्मा जी कहाँ गए हैं?', say: 'śarmā jī kahāṅ gae haiṅ? · shar-maa jee ka-haa(n) ga-eh hai(n)', means: 'Where has Mr. Sharma gone?' } },
      { speak: { text: 'आपके पिताजी कैसे हैं?', say: 'āpke pitājī kaise haiṅ? · aap-keh pi-taa-jee kai-seh hai(n)', means: 'How is your father? (polite)' } },
      { say: 'When you hear वे for one person, it is respect, not a crowd. Context tells you: “वे कहाँ गए हैं?” about a teacher means “where has he gone?”' },
      { say: 'A quick test: if you can put जी after the name, the verb should be plural too. शर्मा जी आ रहे हैं. If it is just शर्मा, singular is fine.' },
      { say: 'Let us practise at the table. You will turn plain sentences into respectful ones, and in the last one decide whether to add the plural at all.' },
      {
        lab: {
          title: 'Rewrite it with respect',
          at: 0,
          intro: 'Come to the demonstration table. Each card has a plain sentence. You choose the respectful version.',
          steps: [
            {
              do: 'Card: “मेरी बहन आ रही है” — now it is your mother',
              ask: 'Which sentence is right?',
              replies: ['मेरी माँ आ रही है', 'मेरी माँ आ रही हैं', 'मेरा माँ आ रहा है'],
              right: 1,
              why: 'माँ is feminine, so मेरी and आ रही, and respect puts the verb in the plural: हैं.',
            },
            {
              do: 'Card: “मेरा भाई घर पर है” — now it is your father',
              ask: 'Which sentence is right?',
              replies: ['मेरे पिताजी घर पर हैं', 'मेरे पिताजी घर पर है', 'मेरा पिताजी घर पर हैं'],
              right: 0,
              why: 'पिताजी takes मेरे and the plural हैं. The other two keep a singular है or the singular मेरा.',
            },
            {
              do: 'Card: your grandfather has gone out',
              ask: 'Which sentence is right?',
              replies: ['दादा जी बाहर गया है', 'दादा जी बाहर गई हैं', 'दादा जी बाहर गए हैं'],
              right: 2,
              why: 'दादा जी is a man, so गए, and respect gives हैं. गया is singular, and गई is feminine.',
            },
            {
              do: 'Card: your grandmother cooked the dal (दाल, feminine)',
              ask: 'Which sentence is right?',
              replies: ['दादी जी ने दाल बनाई है', 'दादी जी ने दाल बनाईं हैं', 'दादी जी ने दाल बनाया है'],
              right: 0,
              why: 'With ने the verb follows दाल, a feminine singular word: बनाई. There is no plural for respect here.',
            },
          ],
          record: 'Write one sentence each about a respected man and woman in your life, with the verb in the right form.',
          after: 'Yes. Plural for the doer, except with ने, where the thing decides. That is the whole trap.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): My grandfather is coming. (respectfully)', accept: [...dv('मेरे दादा जी आ रहे हैं', 'मेरे दादाजी आ रहे हैं'), ...rom('mere', 'dada ji|dadaji', 'aa|a', 'rahe', HAIN)], hint: 'mere dada ji …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How is your mother? (polite)', accept: [...dv('आपकी माताजी कैसी हैं', 'आपकी माता जी कैसी हैं', 'आपकी माँ कैसी हैं'), ...rom('aapki|apki', 'mataji|maa|ma', 'kaisi|kaisee', HAIN)], hint: 'aapki … kaisi …' } },
      { listen: { text: 'पिताजी ने खाना खा लिया है', ask: 'What did you hear?', replies: ['Father has eaten', 'Father is cooking', 'Father will eat later'], right: 0, why: 'खा लिया है is “has eaten,” and ने is why the verb says लिया, following खाना. The sentence has no plural, but पिताजी carries the respect.' } },
      { note: { prompt: 'Write three sentences about three respected people in your life (an elder, a teacher, a boss), each with the right verb.', example: 'मेरी दादी जी आ रही हैं। शर्मा जी बाहर गए हैं।' } },
      { pause: PAUSE },
    ],
    recap: [
      'About an elder, three words move together: मेरे, the plural verb and हैं. Keep them all in line.',
      'With ने in the past, the verb follows the thing, not the person: पिताजी ने खाना खाया, दादी जी ने दाल बनाई. Respect is in जी and the title.',
      'Ask after the family in the polite plural: आपके पिताजी कैसे हैं? Answer, then hand the talk back with आप सुनाइए.',
      'At work use surname + जी, or सर and मैडम, until people invite you to do otherwise.',
    ],
    words: [
      { term: 'चाचा जी (chāchā jī)', means: 'uncle (father’s younger brother), respectfully', say: 'chaa-chaa jee' },
      { term: 'बुआ जी (buā jī)', means: 'aunt (father’s sister), respectfully', say: 'bu-aa jee' },
      { term: 'दादा जी (dādā jī)', means: 'grandfather (father’s father)', say: 'daa-daa jee' },
      { term: 'सुनाइए (sunāie)', means: 'tell me, go on (polite)', say: 'su-naa-ee-eh' },
      { term: 'ठीक (ṭhīk)', means: 'fine, all right', say: 'theek' },
      { term: 'सब (sab)', means: 'everyone, all', say: 'sub' },
      { term: 'सर (sar)', means: 'sir (teacher, boss)', say: 'sur' },
      { term: 'मैडम (maiḍam)', means: 'madam (teacher, boss)', say: 'mai-dum' },
      { term: 'दाल (dāl)', means: 'lentils, dal', say: 'daal' },
      { term: 'बनाना (banānā)', means: 'to make, to cook', say: 'bu-naa-naa' },
    ],
    homework: {
      deed: 'Write a one-page “my family in Hindi” with respectful verbs',
      how: '1) Draw a mini family tree: parents, grandparents, one aunt or uncle, one sibling. 2) Under each person write the Hindi title (पिताजी, दादी जी, चाचा जी …). 3) Write one sentence about each elder: where they are or what they are doing, with the plural verb. 4) Write one sentence with ने about something an elder did. 5) Read the page aloud twice and mark any ending you hesitated on. Show the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hind302-7',
    title: 'Practice: invitations, visits and polite refusals',
    minutes: 14,
    goals: [
      'Invite someone, and accept or decline an invitation politely',
      'Run a whole visit from the gate to goodbye',
      'Use ना, a short reason and “next time” to soften a request or a refusal',
    ],
    steps: [
      {
        say: 'नमस्ते. In Unit 1 you learned the pieces of a visit. Today you run a whole one, from the invitation to the goodbye, the way it really goes.',
        board: {
          title: 'HIND 302 · A whole visit',
          lines: ['1  the invitation', '2  at the door: the gift', '3  offering, refusing, insisting', '4  praise', '5  leaving: asking permission'],
        },
      },
      {
        say: 'Start with the invitation. आइए asks now. आइएगा asks for later, and it is a little more polite. Many hosts add ज़रूर, “do come.”',
        board: {
          title: 'Inviting',
          lines: ['कल शाम को हमारे घर आइएगा।', 'चाय पर आइए।   Come for tea.', 'ज़रूर आइएगा!   Do come!', 'ज़रूर, मैं ज़रूर आऊँगा।   Of course I will.'],
        },
      },
      { phrase: { text: 'कल शाम को हमारे घर आइएगा', say: 'kal śām ko hamāre ghar āiegā · kul shaam ko hum-aa-reh ghur aa-ee-eh-gaa', means: 'Please come to our house tomorrow evening' } },
      { speak: { text: 'ज़रूर, मैं ज़रूर आऊँगा', say: 'zarūr, maiṅ zarūr āūṅgā · zuh-roor, main zuh-roor aa-oo(n)-gaa', means: 'Of course, I will certainly come' } },
      { say: 'If you cannot come, do not just say no. Give a short reason, and promise another time. A bare “no” can feel like a closed door.' },
      { phrase: { text: 'उस दिन काम है, अगली बार ज़रूर आऊँगा', say: 'us din kām hai, aglī bār zarūr āūṅgā · us din kaam hai, ug-lee baar zuh-roor aa-oo(n)-gaa', means: 'I have work that day; next time, for sure' } },
      {
        check: {
          ask: 'A friend’s mother invites you for Sunday lunch, but you are busy. What is the kindest answer?',
          replies: ['नहीं, मैं नहीं आऊँगा', 'माफ़ कीजिए आंटी, उस दिन मुझे काम है। अगली बार ज़रूर!', 'जी हाँ, आऊँगा (and then stay away)'],
          right: 1,
          why: 'Apologize, give a short reason and promise next time. A flat no is cold, and saying yes without meaning it is worse.',
        },
      },
      {
        say: 'At the door, bring something small: sweets or fruit. Greet the eldest first. The host will say there was no need, and that is not a refusal.',
        board: {
          title: 'At the door',
          lines: ['नमस्ते अंकल, नमस्ते आंटी।', 'यह आपके लिए है, थोड़ी मिठाई।', 'अरे, इसकी क्या ज़रूरत थी!', 'आइए-आइए, अंदर आइए।'],
        },
      },
      { say: 'To accept, say ज़रूर and repeat the day, so both of you know: “जी, रविवार को ज़रूर आऊँगा.” It shows you heard and mean it.' },
      { phrase: { text: 'अरे, इसकी क्या ज़रूरत थी!', say: 'are, iskī kyā zarūrat thī! · uh-reh, is-kee kyaa zuh-roo-rut thee', means: 'Oh, there was no need for this! (said warmly)' } },
      { speak: { text: 'यह आपके लिए है, थोड़ी मिठाई', say: 'yah āpke lie hai, thoṛī miṭhāī · yuh aap-keh li-eh hai, tho-ree mi-thaa-ee', means: 'This is for you, a few sweets' } },
      {
        say: 'Now the loop you know: refuse, insist, accept. Count the rounds. Two or three is normal. A host keeps going until you have been truly welcomed.',
        board: {
          title: 'Three rounds',
          lines: ['1  नहीं-नहीं, रहने दीजिए।', '2  अरे, लीजिए ना, थोड़ा सा।', '3  अच्छा, ठीक है, थोड़ा सा।', 'Then: बहुत स्वादिष्ट है!'],
        },
      },
      {
        check: {
          ask: 'You said your polite “नहीं-नहीं” once, and the host insists. If you truly would like some, what do you do?',
          replies: ['Say no for an hour', 'Accept after a round or two, with thanks', 'Leave the room'],
          right: 1,
          why: 'The first no is part of the custom, and the host expects you to accept after one or two rounds. If you truly do not want any, say so kindly and clearly, as in Unit 1.',
        },
      },
      { say: 'Praise something specific. “दाल बहुत स्वादिष्ट है” means more than “अच्छा है.” Hosts remember who noticed the dal.' },
      { say: 'You may offer to help in the kitchen: “मैं कुछ मदद करूँ?” Offer once. Hosts usually say no, and then you sit and enjoy being a guest.' },
      { say: 'When you leave, ask permission, even if you have been asked to stay. The host then invites you back.' },
      {
        say: 'A host may say “थोड़ी देर और बैठिए,” sit a little longer. You can accept, or say you have to go, but say it softly. Here is the leaving script.',
        board: {
          title: 'Leaving',
          lines: ['अब इजाज़त दीजिए।', 'आपसे मिलकर बहुत अच्छा लगा।', 'फिर आइएगा!', 'ज़रूर! नमस्ते।'],
        },
      },
      { phrase: { text: 'आपसे मिलकर बहुत अच्छा लगा', say: 'āpse milkar bahut acchā lagā · aap-seh mil-kur buh-hut uch-chaa lug-aa', means: 'It was lovely to meet you' } },
      { speak: { text: 'अब इजाज़त दीजिए', say: 'ab ijāzat dījie · ub i-jaa-zut dee-jee-eh', means: 'Now please allow me to go' } },
      { say: 'A short message the next day is a lovely touch: “कल की चाय के लिए बहुत धन्यवाद, आंटी!” Hosts keep those in their hearts.' },
      { say: 'Aunty is waiting on the swing, and this lab is the whole visit in four moves. Slow down and keep every “you” polite.' },
      {
        lab: {
          title: 'A whole visit with Sarla Aunty',
          at: 1,
          intro: 'Come to the swing. You are the guest, and Sarla Aunty is the host. We will go from the gate to the goodbye.',
          steps: [
            {
              do: 'Arrive at the gate with a box of sweets',
              ask: 'What do you say first?',
              replies: ['आंटी, मुझे चाय दीजिए', 'नमस्ते आंटी, यह आपके लिए है, थोड़ी मिठाई', 'तू कैसी है आंटी?'],
              right: 1,
              why: 'Greet, then hand over the gift with आपके. Asking for tea at once is pushy, and तू is wrong for an elder.',
            },
            {
              do: 'Aunty offers a third laddoo, and you are full',
              ask: 'Which answer softens the no best?',
              replies: ['नहीं चाहिए', 'बस करो', 'जी नहीं, धन्यवाद, सच में पेट भर गया है'],
              right: 2,
              why: 'Thank her, and say you are full, in the polite plural. The first is bare, and the second is a तुम command, far too blunt for an elder.',
            },
            {
              do: 'Aunty laughs and puts it on your plate anyway',
              see: 'She says, “खा लो, खा लो, घर की बनी है!” An elder may use तुम with a young guest. You keep आप with her.',
            },
            {
              do: 'It is getting late, and you want to leave',
              ask: 'Which is the polite way to go?',
              replies: ['अब मैं जा रहा हूँ', 'अब इजाज़त दीजिए, आपसे मिलकर बहुत अच्छा लगा', 'चलो, चलता हूँ'],
              right: 1,
              why: 'Ask permission and say you enjoyed it. The first only states a fact, and the third is for a close friend.',
            },
          ],
          record: 'Write the five lines of a visit you would say at a real friend’s home: gate, gift, refusal, praise, goodbye.',
          after: 'A whole visit, and nobody was rude and nobody went hungry. That is the goal.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please come to our house on Sunday. (politely, to an elder)', accept: [...dv('आप रविवार को हमारे घर आइएगा', 'रविवार को हमारे घर आइएगा', 'आप रविवार को हमारे घर आइए', 'रविवार को हमारे घर आइए', 'आप इतवार को हमारे घर आइए', 'इतवार को हमारे घर आइएगा'), ...rom('ravivar|ravivaar|itwar|itvar', 'ko', 'hamare', 'ghar', 'aaiyega|aiyega|aaiye|aiye'), ...rom(AAP, 'ravivar|ravivaar|itwar|itvar', 'ko', 'hamare', 'ghar', 'aaiyega|aiyega|aaiye|aiye')], hint: 'ravivar ko hamare …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will certainly come. (to a friend)', accept: [...dv('मैं ज़रूर आऊँगा', 'मैं ज़रूर आऊँगी', 'मैं जरूर आऊँगा'), ...rom('main|mai|mein', 'zarur|zaroor|jarur', 'aaunga|aunga|aaungi|aungi')], hint: 'main zarur …' } },
      { listen: { text: 'अब इजाज़त दीजिए', ask: 'What is the speaker doing?', replies: ['Asking leave to go', 'Asking for more tea', 'Asking the way to the station'], right: 0, why: 'इजाज़त means permission. “अब इजाज़त दीजिए” is the polite way to say it is time to go.' } },
      { explain: { ask: 'In your own words: what happens in the refuse, insist and accept custom, and why do hosts do it?', look: ['refuse', 'insist', 'welcome', 'polite', 'host'], model: 'A guest refuses politely once, the host insists, and after a round or two the guest accepts. It shows the guest is modest and the host is generous. The insistence is a kindness, not pressure. A guest who is truly full says so kindly and praises the food.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Invite with आइएगा and ज़रूर. Decline with an apology, a short reason and “अगली बार ज़रूर.”',
      'A host who says “इसकी क्या ज़रूरत थी” is pleased, not refusing your gift.',
      'Refuse once, let the host insist, and accept after a round or two. If you truly do not want any, say so kindly.',
      'Leave by asking permission: अब इजाज़त दीजिए, and say you enjoyed meeting them.',
    ],
    words: [
      { term: 'इजाज़त (ijāzat)', means: 'permission', say: 'i-jaa-zut' },
      { term: 'मिठाई (miṭhāī)', means: 'sweets', say: 'mi-thaa-ee' },
      { term: 'ज़रूर (zarūr)', means: 'certainly, do', say: 'zuh-roor' },
      { term: 'अगली बार (aglī bār)', means: 'next time', say: 'ug-lee baar' },
      { term: 'शाम (śām)', means: 'evening', say: 'shaam' },
      { term: 'रविवार (ravivār)', means: 'Sunday (also इतवार)', say: 'ru-vi-vaar' },
      { term: 'अंदर (andar)', means: 'inside', say: 'un-dur' },
      { term: 'ज़रूरत (zarūrat)', means: 'need', say: 'zuh-roo-rut' },
      { term: 'लगना (lagnā)', means: 'to feel, to seem (अच्छा लगा: felt good)', say: 'lug-naa' },
      { term: 'घर की बनी (ghar kī banī)', means: 'homemade', say: 'ghur kee bu-nee' },
    ],
    homework: {
      deed: 'Invite someone in Hindi, and write the whole visit as a script',
      how: '1) Write a short Hindi invitation message to a real friend or family member, using आइएगा, and send it or read it aloud. 2) Write the five lines of the visit as you would say them: gate, gift, one refusal and one acceptance, praise, goodbye. 3) Read the script aloud to someone, or record it. 4) If a Hindi-speaking friend can read it, ask them which line sounds stiff. Show the script and the invitation.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hind302-8',
    title: 'Practice: mixed-language messages and replies',
    minutes: 13,
    goals: [
      'Read a short Roman-letter Hindi message and say what it means',
      'Answer in the same mix, at the right level for the person',
      'Tell a Sanskrit word from a Persian-Arabic or English one by its use',
    ],
    steps: [
      {
        say: 'नमस्ते. Real messages are a mix of Hindi grammar, Urdu-origin words and English nouns, often typed in Roman letters. Today you read them and answer.',
        board: {
          title: 'HIND 302 · Practice: real messages',
          lines: ['Roman:  kal milte hain?', 'Devanagari:  कल मिलते हैं?', 'Hinglish:  kal meeting hai, late mat hona', 'Same grammar, three spellings, two registers'],
        },
      },
      {
        say: 'Worked case. A friend texts: “Yaar, kal ka plan cancel ho gaya. Phone karna.” Read it in pieces: the English nouns, then the Hindi frame around them.',
        board: {
          title: 'Reading a message in pieces',
          lines: ['यार, कल का प्लान कैंसल हो गया।', 'Friend, tomorrow’s plan got cancelled.', 'कैंसल + हो गया = got cancelled', 'फ़ोन करना = call me (casual request)'],
        },
      },
      { phrase: { text: 'यार, कल का प्लान कैंसल हो गया', say: 'yār, kal kā plān kaiṅsal ho gayā · yaar, kul kaa plaan kain-sul ho ga-yaa', means: 'Friend, tomorrow’s plan got cancelled' } },
      { say: 'Answer at his level. With a close friend it is plain: “ठीक है यार, शाम को फ़ोन करता हूँ.” A woman would say करती हूँ. Short and warm.' },
      { say: 'Notice what a friend’s text drops: no “you,” no formal verb, just stems like फ़ोन करना and लेट मत होना. Short is warm between friends.' },
      { speak: { text: 'ठीक है यार, शाम को फ़ोन करता हूँ', say: 'ṭhīk hai yār, śām ko fon kartā hūṅ · theek hai yaar, shaam ko fon kur-taa hoon', means: 'Okay, friend, I’ll call in the evening' } },
      { say: 'Urdu-origin words are everywhere: शुक्रिया, ज़रूर, ख़याल, यार. They are not foreign; they are everyday Hindi, used by almost everyone.' },
      {
        say: 'Now the same news for your boss. The English nouns stay, but everything around them changes: सर, आप, a full sentence and the polite future.',
        board: {
          title: 'Same news, two levels',
          lines: ['Friend:  यार, प्लान कैंसल हो गया। फ़ोन करना।', 'Boss:  सर, प्लान कैंसल हो गया है।', '          मैं आपको फ़ोन करूँगा।', 'English nouns stay. The “you” and the verb change.'],
        },
      },
      { phrase: { text: 'सर, मैं आपको शाम को फ़ोन करूँगा', say: 'sar, maiṅ āpko śām ko fon karūṅgā · sur, main aap-ko shaam ko fon ka-roo(n)-gaa', means: 'Sir, I will phone you in the evening' } },
      {
        check: {
          ask: 'Your manager writes about a meeting. Which reply is right for a manager?',
          replies: ['ठीक है यार, देखता हूँ', 'हाँ हाँ, आ जाता हूँ', 'जी सर, मैं दस बजे आ जाऊँगा'],
          right: 2,
          why: 'जी, सर and the polite future show respect, and आ जाऊँगा is the paired verb from HIND 301. The others sound like talk with a friend.',
        },
      },
      { say: 'Always reply in the register you received, and when unsure go one step more polite. Too much respect never offends.' },
      { speak: { text: 'जी सर, मैं दस बजे आ जाऊँगा', say: 'jī sar, maiṅ das baje ā jāūṅgā · jee sur, main dus bu-jeh aa jaa-oo(n)-gaa', means: 'Yes sir, I’ll be there at ten' } },
      { say: 'Texts also shorten: “kal,” “pls,” “thx.” Fine with friends, but with elders and bosses write whole words, and a polite greeting first.' },
      {
        say: 'Roman Hindi has no fixed spelling. Read by sound, and say it aloud. Two traps: main is “I,” but mein is “in,” and hai and hain are one and many.',
        board: {
          title: 'Roman Hindi is read by sound',
          lines: ['main = मैं (I)  ·  mein / me = में (in)', 'hai = है  ·  hain / hein = हैं', 'nahi / nahin = नहीं  ·  kya / kyaa = क्या', 'ho gaya = हो गया (it happened, it got done)'],
        },
      },
      {
        check: {
          ask: 'A text says, “Main ghar mein hoon.” What does it mean?',
          replies: ['I will go home', 'I am at home, in the house', 'The house is mine'],
          right: 1,
          why: 'Main is “I,” ghar mein is “in the house,” and hoon is “am.” The first needs a future (jaunga), and the third needs mera.',
        },
      },
      {
        say: 'The word-stocks from HIND 301 now help. The same idea often has a casual word and a formal one, and your choice sets the mood.',
        board: {
          title: 'One idea, two stocks',
          lines: ['इंतज़ार (Persian-Arabic) · प्रतीक्षा (Sanskrit)', 'ज़िंदगी · जीवन   (life)', 'दोस्त · मित्र   (friend)', 'शुक्रिया · धन्यवाद   (thanks)', 'Left: chat and speech · Right: notices and formal talk'],
        },
      },
      { phrase: { text: 'मैं आपका इंतज़ार कर रहा हूँ', say: 'maiṅ āpkā intazār kar rahā hūṅ · main aap-kaa in-ti-zaar kur ru-haa hoon', means: 'I am waiting for you (polite)' } },
      { speak: { text: 'मैं आपका इंतज़ार कर रहा हूँ', say: 'maiṅ āpkā intazār kar rahā hūṅ · main aap-kaa in-ti-zaar kur ru-haa hoon', means: 'I am waiting for you (polite)' } },
      { phrase: { text: 'कृपया प्रतीक्षा कीजिए', say: 'kṛpayā pratīkṣā kījie · kri-puh-yaa pru-teek-shaa kee-jee-eh', means: 'Please wait (formal)' } },
      { say: 'When a word in a message is new, find the English noun and then the verb. Two known pieces usually give you the whole meaning.' },
      { say: 'Imran, the poster painter, writes both kinds on his wall. Go and read his posters, and tell the casual from the formal.' },
      {
        lab: {
          title: 'Reading the poster wall',
          at: 2,
          intro: 'Come to the film posters. Imran paints a caption in chat style and, below it, the formal line. Let us read both.',
          steps: [
            { do: 'Read the chat-style caption', see: 'It says: “Kal se theatre mein! Tickets book kar lo.” Imran says: “English nouns, Hindi grammar: tickets, theatre, book.”' },
            {
              do: 'Read “book kar lo” again',
              ask: 'What is the poster telling you to do?',
              replies: ['Book the tickets', 'Cancel the tickets', 'Sell the tickets'],
              right: 0,
              why: 'The English verb book comes in with kar lo, “do it.” This is the pattern from lesson 4: English word plus करना.',
            },
            {
              do: 'Look at the word “kal” in the caption',
              ask: 'What does कल mean?',
              replies: ['Only tomorrow', 'Only yesterday', 'Either one; context tells you'],
              right: 2,
              why: 'कल is both yesterday and tomorrow. The verb or the words around it decide; here “से” and an opening film point to tomorrow.',
            },
            {
              do: 'Read the formal line under it',
              ask: 'Which version would a formal notice use for “Please wait”?',
              replies: ['wait karo yaar', 'इंतज़ार कर यार', 'कृपया प्रतीक्षा कीजिए'],
              right: 2,
              why: 'कृपया, a Sanskrit-stock word, and कीजिए are formal. The other two are casual, one in English and one in plain Hindi with तू.',
            },
          ],
          record: 'Write a short caption for something in your life with one English noun and a Hindi verb, then its formal version.',
          after: 'Two registers on one wall. You can read both, and you can choose.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): The meeting got cancelled. (Hinglish is fine)', accept: [...dv('मीटिंग कैंसल हो गई', 'मीटिंग कैंसल हो गयी', 'मीटिंग रद्द हो गई', 'मीटिंग रद्द हो गयी'), ...rom('meeting', 'cancel|cansal|kainsal', 'ho', 'gayi|gai|gayee'), ...rom('meeting', 'radd', 'ho', 'gayi|gai|gayee')], hint: 'meeting … ho gayi' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will call you in the evening. (to a friend, using तुम)', accept: [...dv('मैं तुम्हें शाम को फ़ोन करूँगा', 'मैं तुम्हें शाम को फ़ोन करूँगी', 'मैं शाम को तुम्हें फ़ोन करूँगा', 'मैं शाम को तुम्हें फ़ोन करूँगी'), ...rom('main|mai|mein', 'tumhe|tumhen|tumhein|tumko', 'shaam|sham', 'ko', 'phone|fon', 'karunga|karungi'), ...rom('main|mai|mein', 'shaam|sham', 'ko', 'tumhe|tumhen|tumhein|tumko', 'phone|fon', 'karunga|karungi')], hint: 'main tumhe shaam …' } },
      { listen: { text: 'कल की मीटिंग कैंसल हो गई', ask: 'What happened?', replies: ['The meeting was cancelled', 'The meeting moved to next week', 'The meeting ran late'], right: 0, why: 'कैंसल हो गई is “got cancelled.” The English word cancel takes हो जाना, and गई matches the feminine word मीटिंग.' } },
      { note: { prompt: 'Write one real message you might send in Hinglish to a friend, and then the same news for a boss or an elder.', example: 'Friend: यार, ट्रेन लेट है। Boss: सर, ट्रेन देर से है, मैं थोड़ा देर से आऊँगा।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read a mixed message in pieces: the English nouns first, then the Hindi frame (हो गया, करना, कर रहा हूँ) around them.',
      'For a boss or an elder, keep the English nouns but change the “you” and the verb: सर, आपको, करूँगा.',
      'Roman Hindi is read by sound: main = मैं, mein = में, hai and hain are one and many; कल can mean yesterday or tomorrow.',
      'Choose the stock to suit the mood: इंतज़ार and शुक्रिया for talk, प्रतीक्षा and धन्यवाद for notices.',
    ],
    words: [
      { term: 'इंतज़ार (intazār)', means: 'wait, waiting', say: 'in-ti-zaar' },
      { term: 'प्रतीक्षा (pratīkṣā)', means: 'waiting (formal)', say: 'pru-teek-shaa' },
      { term: 'कृपया (kṛpayā)', means: 'please (formal)', say: 'kri-puh-yaa' },
      { term: 'मीटिंग (mīṭiṅg)', means: 'meeting', say: 'mee-ting' },
      { term: 'कैंसल (kaiṅsal)', means: 'cancelled (English word)', say: 'kain-sul' },
      { term: 'रद्द (radd)', means: 'cancelled (everyday Hindi word)', say: 'rudd' },
      { term: 'प्लान (plān)', means: 'plan', say: 'plaan' },
      { term: 'यार (yār)', means: 'friend, mate (casual)', say: 'yaar' },
      { term: 'दस बजे (das baje)', means: 'at ten o’clock', say: 'dus bu-jeh' },
      { term: 'बुक (buk)', means: 'book, reserve (English word)', say: 'buk' },
    ],
    homework: {
      deed: 'Write six messages in Hinglish and Hindi, for a friend and a boss',
      how: '1) Invent three real situations from your week: a plan changed, running late, a thank-you. 2) For each, write a short Hinglish message to a close friend, in Roman letters. 3) Write the same news to a boss or elder, in Devanagari if you can, with आप and the polite verb. 4) Underline every English word and mark what each one needs (करना, होना). 5) Read all six aloud and record them. Do not use anyone’s real messages. Show the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hind302-9',
    title: 'On the job: answering a customer’s phone call',
    minutes: 14,
    goals: [
      'Answer a work call politely, and find out who is calling and why',
      'Give bad news honestly, without promising what you cannot keep',
      'Write the call down and send a short follow-up message',
    ],
    steps: [
      {
        say: 'नमस्ते. Today you work at a shop’s help line. Mr. Verma calls about a late parcel. This is a daily job for many people, and it is spoken in Hindi.',
        board: {
          title: 'HIND 302 · On the job: the phone',
          lines: ['Case: a customer calls about a late parcel', 'Tools: phone, order sheet, call log, WhatsApp', 'Goal: help, be honest, write it down'],
        },
      },
      {
        say: 'Answer in a set order: a greeting, your name, then an invitation to speak. On the phone nobody sees your face, so your words must be warm.',
        board: {
          title: 'Answering the phone',
          lines: ['हेलो, नमस्ते। मैं रवि बोल रहा हूँ।', 'आप कौन बोल रहे हैं?', 'कहिए, मैं आपकी क्या सेवा करूँ?', 'जी, बताइए।'],
        },
      },
      { phrase: { text: 'हेलो, नमस्ते, मैं रवि बोल रहा हूँ', say: 'helo, namaste, maiṅ ravi bol rahā hūṅ · hello, nu-mus-teh, main ru-vi bol ru-haa hoon', means: 'Hello, namaste, this is Ravi speaking' } },
      { phrase: { text: 'आप कौन बोल रहे हैं?', say: 'āp kaun bol rahe haiṅ? · aap kown bol ru-heh hai(n)', means: 'Who is speaking? (polite)' } },
      { say: 'Use आप and plural verbs for every caller, even a young one. Add जी, as in “जी, बताइए,” to keep the line warm. Never use तुम with a customer.' },
      {
        check: {
          ask: 'A customer you do not know has called. Which question asks who is speaking, politely?',
          replies: ['तू कौन बोल रहा है?', 'आप कौन बोल रहे हैं?', 'तुम कौन बोल रहे हो?'],
          right: 1,
          why: 'A stranger on a work call gets आप and the plural रहे हैं. तू and तुम are for friends and children.',
        },
      },
      {
        say: 'Next, find the facts. Ask for the order number and read it back. Hearing digits wrongly is the commonest mistake on the phone.',
        board: {
          title: 'Getting the facts',
          lines: ['आपका ऑर्डर नंबर क्या है?', 'आपका नाम और फ़ोन नंबर बताइए।', 'एक मिनट, मैं देखता हूँ।', 'लाइन पर बने रहिए।'],
        },
      },
      { phrase: { text: 'आपका ऑर्डर नंबर क्या है?', say: 'āpkā ordar nambar kyā hai? · aap-kaa or-dur num-bur kyaa hai', means: 'What is your order number?' } },
      { speak: { text: 'लाइन पर बने रहिए', say: 'lāin par bane rahie · lain pur bu-neh ru-hi-eh', means: 'Please stay on the line' } },
      { say: 'Read the number back slowly: “मैं दोहराता हूँ,” I repeat it. Then ask “ठीक?” This is the same check-back habit that good nurses and bank clerks use.' },
      { say: 'Your tool is an order sheet in Excel or Google Sheets. Search the order number, read the status, and see the date. Tell him you are looking.' },
      { say: 'Say the facts before the feelings. “पार्सल देर से है” first, then “खेद है.” A caller who is upset wants the news, and an apology comes second.' },
      {
        say: 'Now the hard part, bad news. Say it plainly, say sorry once, and give a time only if you are sure. Do not promise what you cannot keep.',
        board: {
          title: 'Giving bad news',
          lines: ['आपका पार्सल एक दिन देर से पहुँचेगा।', 'असुविधा के लिए खेद है।', 'कल शाम तक उम्मीद है।', 'पक्का पता चलते ही मैं फ़ोन करूँगा।'],
        },
      },
      { phrase: { text: 'माफ़ कीजिए, आपको इंतज़ार करना पड़ा', say: 'māf kījie, āpko intazār karnā paṛā · maaf kee-jee-eh, aap-ko in-ti-zaar kur-naa pu-raa', means: 'Sorry, you had to wait' } },
      { speak: { text: 'आपका पार्सल एक दिन देर से पहुँचेगा', say: 'āpkā pārsal ek din der se pahuṅchegā · aap-kaa paar-sul ek din dayr seh puh-hun-che-gaa', means: 'Your parcel will arrive one day late' } },
      { say: 'Do not promise on the spot just to end an awkward call. A kept small promise earns more trust than a broken big one. Say less, and do it.' },
      { speak: { text: 'मैं आपको दोबारा फ़ोन करूँगा', say: 'maiṅ āpko dobārā fon karūṅgā · main aap-ko do-baa-raa fon ka-roo(n)-gaa', means: 'I will phone you again' } },
      {
        check: {
          ask: 'You think the parcel will come tomorrow, but you are not sure. What is the honest thing to say?',
          replies: ['कल पक्का आ जाएगा', 'कल शाम तक उम्मीद है, पक्का पता चलते ही फ़ोन करूँगा', 'पता नहीं, आप ख़ुद देखिए'],
          right: 1,
          why: 'Say what you expect, and promise only what you control: to call when you know. The first promises too much, and the third gives no help.',
        },
      },
      {
        say: 'Rules of the job. Never ask a caller for a password or an OTP, and never read out another customer’s details. If unsure, ask your supervisor first.',
        board: {
          title: 'Standards on the phone',
          lines: ['Confirm who you are speaking to', 'Never ask for a password or OTP', 'Do not read out other people’s details', 'Write the call in the log, then follow up'],
        },
      },
      {
        say: 'Last, close warmly and follow up in writing. A short WhatsApp message with a name and a time is something every employer recognizes.',
        board: {
          title: 'The follow-up message',
          lines: ['वर्मा जी, नमस्ते।', 'आपका पार्सल कल शाम तक पहुँचने की उम्मीद है।', 'असुविधा के लिए खेद है।', '— रवि, ABC स्टोर'],
        },
      },
      { say: 'Now take the call. The phone is ringing at the demonstration table, and Mr. Verma will go through the case with you, step by step.' },
      {
        lab: {
          title: 'Mr. Verma’s late parcel',
          at: 0,
          intro: 'Come to the demonstration table. The phone is ringing. Mr. Verma is on the line about his parcel. You answer.',
          steps: [
            {
              do: 'He says: “हेलो, मैं वर्मा बोल रहा हूँ.”',
              ask: 'How do you answer?',
              replies: ['जी, नमस्ते वर्मा जी, बताइए, क्या बात है?', 'कौन? क्या चाहिए?', 'हाँ बोल, क्या हुआ?'],
              right: 0,
              why: 'Greet him by name with जी and आप-level courtesy. The second is blunt, and the third uses तू, which is rude to a customer.',
            },
            {
              do: 'He gives his order number, and you need a minute',
              ask: 'What do you say?',
              replies: ['रुक, देखता हूँ', 'एक मिनट, मैं देखता हूँ। आप लाइन पर बने रहिए', 'बाद में फ़ोन कीजिए'],
              right: 1,
              why: 'Tell him what you are doing and how long, politely. रुक is a तू command, and sending him away helps nobody.',
            },
            {
              do: 'The sheet says the parcel is one day late',
              ask: 'How do you give him the news?',
              replies: ['आपका पार्सल एक दिन देर से पहुँचेगा। असुविधा के लिए खेद है', 'पार्सल लेट है, मुझे नहीं पता', 'पार्सल आज ही आ जाएगा, पक्का!'],
              right: 0,
              why: 'The news is plain, with one apology. The second helps no one, and the third is a promise the sheet does not support.',
            },
            {
              do: 'He asks: “क्या कल पक्का आ जाएगा?” You cannot be sure',
              ask: 'What is the honest answer?',
              replies: ['जी, पक्का, कल आ जाएगा', 'पता नहीं, आप ख़ुद देखिए', 'जी, कल शाम तक की उम्मीद है। पक्का पता चलते ही मैं आपको फ़ोन करूँगा'],
              right: 2,
              why: 'You say what you expect and promise only to call. A false “पक्का” makes the next call angrier.',
            },
          ],
          record: 'Write the call-log line in English: who called, what was wrong, and what you promised.',
          after: 'Good call. He is calmer, and you promised only what you can keep. That is what makes a help line trusted.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please tell me your order number. (to a customer)', accept: [...dv('आप अपना ऑर्डर नंबर बताइए', 'अपना ऑर्डर नंबर बताइए', 'कृपया अपना ऑर्डर नंबर बताइए', 'आप कृपया अपना ऑर्डर नंबर बताइए'), ...rom('apna', 'order', 'number', 'bataiye|bataaiye'), ...rom(AAP, 'apna', 'order', 'number', 'bataiye|bataaiye'), ...rom('kripya', 'apna', 'order', 'number', 'bataiye|bataaiye')], hint: 'aap apna order …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Sorry for the wait. (to a customer)', accept: [...dv('इंतज़ार के लिए माफ़ कीजिए', 'माफ़ कीजिए, आपको इंतज़ार करना पड़ा', 'इंतज़ार के लिए खेद है'), ...rom('intezaar|intezar|intazar', 'ke', 'liye', 'maaf|maf', 'kijiye|kijie'), ...rom('maaf|maf', 'kijiye|kijie', 'aapko|apko', 'intezaar|intezar|intazar', 'karna', 'pada|paraa'), ...rom('intezaar|intezar|intazar', 'ke', 'liye', 'khed', 'hai')], hint: 'intezaar ke liye …' } },
      { listen: { text: 'मैं आपको दस मिनट में फ़ोन करता हूँ', ask: 'What will the speaker do?', replies: ['Phone back in ten minutes', 'Wait ten minutes for a call', 'Send a message tomorrow'], right: 0, why: 'मैं आपको फ़ोन करता हूँ is “I phone you.” दस मिनट में is “in ten minutes.” The caller is the one who will call back.' } },
      { note: { prompt: 'Write the three things you would say in a call about a late order: the greeting, the news and the promise. Use आप.', example: 'नमस्ते, मैं रवि बोल रहा हूँ। पार्सल एक दिन देर से है। मैं कल फ़ोन करूँगा।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Answer in order: हेलो, नमस्ते, your name, then “आप कौन बोल रहे हैं?” Use आप and plural verbs for every customer.',
      'Get the facts and read them back: order number, name, “मैं दोहराता हूँ.” Tell the caller what you are doing: एक मिनट, मैं देखता हूँ.',
      'Give bad news plainly, say sorry once, and promise only what you control: “पक्का पता चलते ही मैं फ़ोन करूँगा.”',
      'Never ask for a password or OTP, keep other people’s details private, log the call and send a short follow-up message.',
    ],
    words: [
      { term: 'ग्राहक (grāhak)', means: 'customer', say: 'graa-huk' },
      { term: 'पार्सल (pārsal)', means: 'parcel', say: 'paar-sul' },
      { term: 'ऑर्डर नंबर (ordar nambar)', means: 'order number', say: 'or-dur num-bur' },
      { term: 'असुविधा (asuvidhā)', means: 'inconvenience', say: 'u-su-vi-dhaa' },
      { term: 'खेद (khed)', means: 'regret, sorrow (formal apology)', say: 'khed' },
      { term: 'दोबारा (dobārā)', means: 'again, a second time', say: 'do-baa-raa' },
      { term: 'पक्का (pakkā)', means: 'sure, certain, firm', say: 'puk-kaa' },
      { term: 'शिकायत (śikāyat)', means: 'complaint', say: 'shi-kaa-yut' },
      { term: 'दोहराना (dohrānā)', means: 'to repeat', say: 'doh-raa-naa' },
      { term: 'सुपरवाइज़र (supervāizar)', means: 'supervisor', say: 'su-pur-vai-zur' },
    ],
    homework: {
      deed: 'Write a ten-line Hindi phone script for a customer call and record it',
      how: '1) Pick a situation: a late parcel, a wrong bill, a booking change. 2) Write ten lines in Hindi for the person who answers: the greeting, asking who is calling, asking for a number, a pause, the news, an honest promise, the apology and the close. 3) Use आप and plural verbs throughout. 4) Read the script aloud to a friend, or record it as a voice memo. 5) Write the call-log line in English. Show the script and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hind302-10',
    title: 'On the job: your first week in a Hindi-speaking office',
    minutes: 14,
    goals: [
      'Greet a manager, a coworker and the office staff at the right level',
      'Say politely that you did not understand, and ask for it again',
      'Write a short, polite request for a day off',
    ],
    steps: [
      {
        say: 'नमस्ते. You have a new job at a small company where people speak Hindi and English together. It is your first week, and the people are new too.',
        board: {
          title: 'HIND 302 · On the job: a new office',
          lines: ['Case: your first week in a company', 'People: Kapoor मैडम, Amit, the office staff', 'Tools: email, a WhatsApp group, a meeting link', 'Goal: respect, clarity, one clear message'],
        },
      },
      {
        say: 'Introduce yourself to your manager first, with आप and her title. Add one line that asks for her help. That is how a newcomer is welcomed.',
        board: {
          title: 'Meeting the team',
          lines: ['नमस्ते मैडम, मैं आज से आपकी टीम में हूँ।', 'मेरा नाम राहुल है, मैं नया हूँ।', 'आपसे मिलकर अच्छा लगा।', 'कोई ग़लती हो तो बताइएगा।'],
        },
      },
      { phrase: { text: 'नमस्ते मैडम, मैं आज से आपकी टीम में हूँ', say: 'namaste maiḍam, maiṅ āj se āpkī ṭīm meṅ hūṅ · nu-mus-teh mai-dum, main aaj seh aap-kee teem men hoon', means: 'Hello ma’am, from today I am in your team' } },
      { say: 'Your manager is मैडम with आप. A coworker your age starts with आप, then तुम once he invites it. Office staff are often भैया, with आप.' },
      { say: 'Seniors may use तुम with you, and that is normal. You keep आप with them. The two of you are not on the same step, and that is fine.' },
      {
        check: {
          ask: 'Your manager is a woman fifteen years older than you. Which greeting is right on the first day?',
          replies: ['कपूर, कैसी हो?', 'नमस्ते मैडम, आप कैसी हैं?', 'हाय आंटी, क्या हाल है?'],
          right: 1,
          why: 'A manager gets मैडम and the plural: आप कैसी हैं. The first uses a bare surname and तुम, and आंटी is for a parent’s age, not for a manager.',
        },
      },
      {
        say: 'Offices speak Hinglish: English nouns inside Hindi grammar. Learn the common ones, and notice that the verbs and the “you” are still respectful.',
        board: {
          title: 'Office Hinglish',
          lines: ['मीटिंग · डेडलाइन · रिपोर्ट · ईमेल', 'आप मुझे ईमेल भेज दीजिए।', 'रिपोर्ट कल तक तैयार हो जाएगी।', 'मैं देख लेता हूँ।'],
        },
      },
      { phrase: { text: 'आप मुझे ईमेल भेज दीजिए', say: 'āp mujhe īmel bhej dījie · aap mu-jheh ee-mail bhej dee-jee-eh', means: 'Please send me the email' } },
      { speak: { text: 'रिपोर्ट कल तक तैयार हो जाएगी', say: 'ripōrṭ kal tak taiyār ho jāegī · ri-port kul tuk tai-yaar ho jaa-eh-gee', means: 'The report will be ready by tomorrow' } },
      {
        say: 'Now the most useful habit. Never nod and guess. If you did not understand, say so politely and ask again. A question costs less than a mistake.',
        board: {
          title: 'When you do not understand',
          lines: ['माफ़ कीजिए, मैं समझा नहीं।', 'एक बार फिर बताइए।', 'क्या मैं दोहरा दूँ? आप ठीक कर दीजिए।'],
        },
      },
      { phrase: { text: 'माफ़ कीजिए, मैं समझा नहीं', say: 'māf kījie, maiṅ samjhā nahīṅ · maaf kee-jee-eh, main sum-jhaa nuh-hee(n)', means: 'Sorry, I did not understand' } },
      { speak: { text: 'एक बार फिर बताइए, मैडम', say: 'ek bār phir batāie, maiḍam · ek baar phir bu-taa-ee-eh, mai-dum', means: 'Please tell me once more, ma’am' } },
      { say: 'Read the instruction back before you start: “मैं रिपोर्ट आज शाम तक भेज दूँ, ठीक?” It shows what you understood, and she can fix it.' },
      { say: 'A woman says समझी, and a man says समझा. Then repeat the instruction back in your own words. The manager can correct it at once, and no one loses face.' },
      {
        check: {
          ask: 'Your manager gives a fast instruction, and you missed half of it. What is best?',
          replies: ['Say “जी जी” and work it out later', 'Say “माफ़ कीजिए मैडम, मैं समझा नहीं, एक बार फिर बताइए”', 'Ask a coworker nothing and do your best'],
          right: 1,
          why: 'Asking again is respected, and guessing wrong costs her time. Saying “जी जी” while lost is the habit to avoid.',
        },
      },
      {
        say: 'Time off. A leave request is a short written message, and it has four parts: a greeting, the date, how the work will be covered, and thanks.',
        board: {
          title: 'A leave request',
          lines: ['नमस्ते मैडम,', 'मुझे शुक्रवार को एक दिन की छुट्टी चाहिए।', 'मैं गुरुवार तक रिपोर्ट भेज दूँगा।', 'धन्यवाद। — राहुल'],
        },
      },
      { phrase: { text: 'मुझे शुक्रवार को एक दिन की छुट्टी चाहिए', say: 'mujhe śukravār ko ek din kī chhuṭṭī chāhie · mu-jheh shuk-ru-vaar ko ek din kee chhut-tee chaa-hi-eh', means: 'I need one day of leave on Friday' } },
      { speak: { text: 'मैं गुरुवार तक रिपोर्ट भेज दूँगा', say: 'maiṅ guruvār tak ripōrṭ bhej dūṅgā · main gu-ru-vaar tuk ri-port bhej doo(n)-gaa', means: 'I will send the report by Thursday' } },
      { say: 'Write dates and times out in full in a message: “शुक्रवार, 12 तारीख़.” Short forms like “कल” can mean yesterday or tomorrow, as you saw.' },
      { say: 'The team goes for chai together. “चाय पीने चलें?” brings you in. When someone buys your chai, buy the next one. Small habits build trust fast.' },
      { say: 'Keep work messages polite, in writing, and about work. Do not pass on a coworker’s private news. In the lab you will live through one whole morning.' },
      {
        lab: {
          title: 'Your first morning at the office',
          at: 0,
          intro: 'Come to the demonstration table. It is your first morning. Mrs. Kapoor, Amit and the office staff will each speak to you in turn.',
          steps: [
            {
              do: 'You meet Mrs. Kapoor, your manager',
              ask: 'Which line is best?',
              replies: ['हाय कपूर, मैं नया हूँ', 'नमस्ते मैडम, मैं आज से आपकी टीम में हूँ। आपसे मिलकर अच्छा लगा', 'क्या हाल है तुम्हारा, मैडम?'],
              right: 1,
              why: 'मैडम, आप and a warm closing line. The first drops her title, and the third uses तुम with your manager.',
            },
            {
              do: 'Amit, your age, says: “मुझे सर मत कहो, अमित कहो.”',
              ask: 'You ask him where he sits. Which line?',
              replies: ['सर, आप कहाँ बैठते हैं?', 'अमित, तुम कहाँ बैठते हो?', 'अमित जी, आप कहाँ बैठते हैं?'],
              right: 1,
              why: 'He invited you to his first name and तुम, so use them. सर and आप would refuse the invitation.',
            },
            {
              do: 'Mrs. Kapoor explains a task quickly, and you miss part of it',
              ask: 'What do you say?',
              replies: ['जी जी, ठीक है', 'माफ़ कीजिए मैडम, मैं समझा नहीं। एक बार फिर बताइए', 'कुछ नहीं, मैं कर लूँगा'],
              right: 1,
              why: 'Ask once, politely, with her title. The other two hide the problem, and hidden problems grow.',
            },
            {
              do: 'You need Friday off',
              ask: 'Which message is best?',
              replies: ['मुझे कल छुट्टी चाहिए, बस', 'कल नहीं आऊँगा', 'मैडम, मुझे शुक्रवार को एक दिन की छुट्टी चाहिए। मैं गुरुवार तक रिपोर्ट भेज दूँगा'],
              right: 2,
              why: 'A name of the day, how the work is covered and her title. The other two are short and give her nothing to plan with.',
            },
            {
              do: 'Mrs. Kapoor answers your message',
              see: 'She writes: “ठीक है, ईमेल भेज दो.” A senior may use तुम with you. You keep आप with her, and reply: “जी मैडम, अभी भेजता हूँ.”',
            },
          ],
          record: 'Write the leave request you would really send, with the date, the cover and your thanks.',
          after: 'A good first morning: respectful, clear and not afraid to ask. Offices remember that.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please send me the email. (politely)', accept: [...dv('आप मुझे ईमेल भेज दीजिए', 'मुझे ईमेल भेज दीजिए', 'कृपया मुझे ईमेल भेज दीजिए', 'आप मुझे ईमेल भेजिए', 'मुझे ईमेल भेजिए'), ...rom('mujhe', 'email|imail', 'bhej', 'dijiye|dijie'), ...rom('kripya', 'mujhe', 'email|imail', 'bhej', 'dijiye|dijie'), ...rom(AAP, 'mujhe', 'email|imail', 'bhej', 'dijiye|dijie'), ...rom('mujhe', 'email|imail', 'bhejiye'), ...rom(AAP, 'mujhe', 'email|imail', 'bhejiye')], hint: 'mujhe email …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I did not understand; please tell me once more. (to your manager)', accept: [...dv('मैं समझा नहीं, एक बार फिर बताइए', 'मैं समझी नहीं, एक बार फिर बताइए', 'माफ़ कीजिए, मैं समझा नहीं, एक बार फिर बताइए', 'माफ़ कीजिए, मैं समझी नहीं, एक बार फिर बताइए'), ...rom('main|mai|mein', 'samjha|samjhi', NAHI, 'ek', 'baar', 'phir', 'bataiye|bataaiye'), ...rom('maaf|maf', 'kijiye|kijie', 'main|mai|mein', 'samjha|samjhi', NAHI, 'ek', 'baar', 'phir', 'bataiye|bataaiye')], hint: 'main samjha … ek baar …' } },
      { listen: { text: 'मैं रिपोर्ट गुरुवार तक भेज दूँगा', ask: 'What does the speaker promise?', replies: ['To send the report by Thursday', 'To read the report on Thursday', 'To print the report on Friday'], right: 0, why: 'भेज दूँगा is “I will send.” गुरुवार तक is “by Thursday.” The pair भेज देना gives the sense of sending it off for good.' } },
      { note: { prompt: 'Write your own leave request in Hindi, with the day, how you will cover the work and thanks. Then write it in English underneath.', example: 'मैडम, मुझे सोमवार को छुट्टी चाहिए। मैं शुक्रवार तक काम पूरा कर दूँगा। धन्यवाद।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Greet your manager with her title and आप, and add a line that asks for help. A coworker may invite you to तुम; accept it.',
      'Never nod and guess. Say “माफ़ कीजिए, मैं समझा नहीं, एक बार फिर बताइए,” then repeat it back.',
      'A leave request has four parts: greeting, the date, how the work is covered, thanks.',
      'Office Hinglish keeps respect in the verbs and the “you”, even when the nouns are English: ईमेल भेज दीजिए.',
    ],
    words: [
      { term: 'दफ़्तर (daftar)', means: 'office', say: 'duf-tur' },
      { term: 'छुट्टी (chhuṭṭī)', means: 'leave, a holiday', say: 'chhut-tee' },
      { term: 'ईमेल (īmel)', means: 'email', say: 'ee-mail' },
      { term: 'रिपोर्ट (ripōrṭ)', means: 'report', say: 'ri-port' },
      { term: 'डेडलाइन (ḍeḍlāin)', means: 'deadline', say: 'ded-lain' },
      { term: 'टीम (ṭīm)', means: 'team', say: 'teem' },
      { term: 'भेजना (bhejnā)', means: 'to send', say: 'bhej-naa' },
      { term: 'समझना (samajhnā)', means: 'to understand', say: 'su-muj-naa' },
      { term: 'गुरुवार (guruvār)', means: 'Thursday', say: 'gu-ru-vaar' },
      { term: 'शुक्रवार (śukravār)', means: 'Friday', say: 'shuk-ru-vaar' },
    ],
    homework: {
      deed: 'Write a Hindi leave request and a six-line self-introduction for a team',
      how: '1) Write a leave request in Hindi for an imaginary day off, with the four parts: greeting, the day, the cover, thanks. 2) Write six lines to introduce yourself at a first team meeting: name, what you do, where you are from, one thing you enjoy, a request for help, thanks. 3) Use आप with the manager and plural verbs. 4) Read both aloud twice. 5) Ask a Hindi speaker, or a classmate, to read them and mark any line that sounds stiff. Show both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hind302-11',
    title: 'On the job: welcoming visitors at a front desk',
    minutes: 14,
    goals: [
      'Welcome an older visitor with the right title and level of respect',
      'Help a visitor fill in a form, and spell a name the visitor’s way',
      'Keep a visitor’s details private, and hand the case on in a note',
    ],
    steps: [
      {
        say: 'नमस्ते. Today you volunteer at a library’s front desk. An older woman who speaks Hindi wants a library card, and needs a form filled in.',
        board: {
          title: 'HIND 302 · On the job: the front desk',
          lines: ['Case: a visitor needs a library card', 'Tools: a sign-up form, an ID check, a visitor log', 'Goal: welcome, get it right, protect privacy'],
        },
      },
      {
        say: 'Start with a title. For an older stranger, माताजी for a woman and बाबूजी for a man are warm and respectful. Then ask how you can help.',
        board: {
          title: 'Welcoming a visitor',
          lines: ['माताजी / बाबूजी — an older woman / man', 'नमस्ते। कहिए, मैं आपकी क्या सेवा करूँ?', 'आइए, बैठिए।', 'बहन जी / भाई साहब — a grown woman / man'],
        },
      },
      { phrase: { text: 'कहिए, मैं आपकी क्या सेवा करूँ?', say: 'kahie, maiṅ āpkī kyā sevā karūṅ? · keh-hi-eh, main aap-kee kyaa say-vaa ka-roon', means: 'Tell me, how may I help you?' } },
      { say: 'बहन जी and भाई साहब suit a woman or man in midlife, and माताजी and बाबूजी suit the elderly. If you cannot tell, आप and a smile are enough.' },
      { say: 'Stand when she comes to the desk, if you can. Look at her, not the screen. The first ten seconds decide how she feels about everything after.' },
      {
        check: {
          ask: 'An elderly man you do not know comes to the desk. Which greeting is best?',
          replies: ['अबे, क्या चाहिए?', 'तू बैठ, बता क्या चाहिए', 'बाबूजी, नमस्ते। कहिए, मैं आपकी क्या सेवा करूँ?'],
          right: 2,
          why: 'बाबूजी, आप-level words and an offer to help. The first is rude, and the second uses तू, which is wrong for an elder and a stranger.',
        },
      },
      {
        say: 'Now the form. Ask in short, polite commands with आप. Point to each box, and keep a pen in your hand so you can write for the visitor if she asks.',
        board: {
          title: 'Filling in the form',
          lines: ['आपका नाम क्या है?', 'अपना नाम और पता यहाँ लिखिए।', 'आपके नाम की स्पेलिंग क्या है?', 'यहाँ दस्तख़त कीजिए।'],
        },
      },
      { phrase: { text: 'अपना नाम और पता यहाँ लिखिए', say: 'apnā nām aur patā yahāṅ likhie · up-naa naam or pu-taa yuh-haa(n) li-khi-eh', means: 'Please write your name and address here' } },
      { speak: { text: 'यहाँ दस्तख़त कीजिए', say: 'yahāṅ dastkhat kījie · yuh-haa(n) dust-khut kee-jee-eh', means: 'Please sign here' } },
      { say: 'If she says she forgot her glasses, offer to write: “आप बोलिए, मैं लिख देता हूँ.” You speak, and she checks the words. The form is hers.' },
      { say: 'Names are the sharp point. Hindi names in Roman letters have many spellings: Sunita or Suneeta, Rawat or Rawath. Never guess; ask her.' },
      { phrase: { text: 'आपके नाम की स्पेलिंग क्या है?', say: 'āpke nām kī speliṅg kyā hai? · aap-keh naam kee spel-ing kyaa hai', means: 'How is your name spelled?' } },
      { speak: { text: 'कृपया अपना पहचान-पत्र दिखाइए', say: 'kṛpayā apnā pahchān-patra dikhāie · kri-puh-yaa up-naa puh-chaan-pu-tr di-khaa-ee-eh', means: 'Please show your ID' } },
      {
        check: {
          ask: 'The visitor’s name is Sunita Rawat, but you are not sure how she spells it. What do you do?',
          replies: ['Write your best guess', 'Shorten it to Sunita R.', 'Ask her to spell it, or to write it herself'],
          right: 2,
          why: 'A name is the visitor’s own. Ask her, or let her write it. A wrong spelling follows her on every card and letter.',
        },
      },
      {
        say: 'Privacy is the key part of this job. A form holds a name, an address and a phone number. Treat all of it as private and out of others’ sight.',
        board: {
          title: 'Private information',
          lines: ['माफ़ कीजिए, यह निजी जानकारी है।', 'आप उनसे ख़ुद पूछ लीजिए।', 'Never read a visitor’s details aloud', 'Keep forms face down; return the ID'],
        },
      },
      { speak: { text: 'माफ़ कीजिए, यह निजी जानकारी है', say: 'māf kījie, yah nijī jānkārī hai · maaf kee-jee-eh, yuh ni-jee jaan-kaa-ree hai', means: 'Sorry, this is private information' } },
      { phrase: { text: 'आपका कार्ड तैयार है', say: 'āpkā kārḍ taiyār hai · aap-kaa kaard tai-yaar hai', means: 'Your card is ready' } },
      { say: 'Know where you stop. On a health or legal problem you do not advise. Say “इसके बारे में आप डॉक्टर से पूछिए,” and point to someone qualified.' },
      { say: 'ID is checked for the card, not copied or kept unless the library’s rule says so. Give it back at once, and say thanks: “धन्यवाद, यह आपका पहचान-पत्र.”' },
      {
        say: 'End the visit with a note for the next shift. Keep it short and private: initial only, what was done, what comes next. It is how work is handed on.',
        board: {
          title: 'Handoff note (in English)',
          lines: ['Visitor: Mrs. R., Hindi speaker, library card', 'Form done, ID checked; card ready Tuesday', 'Wants large-print books: please call her', 'Written by: (your name)'],
        },
      },
      { say: 'Now try it. At the table there is a form, a pen and a visitor. Each step of the desk work will test one thing you just learned.' },
      {
        lab: {
          title: 'A library card for Mrs. R.',
          at: 0,
          intro: 'Come to the demonstration table. A form, a pen and an older woman are waiting. You are on the front desk.',
          steps: [
            {
              do: 'She walks up to the desk',
              ask: 'How do you greet her?',
              replies: ['क्या चाहिए तुम्हें?', 'माताजी, नमस्ते। कहिए, मैं आपकी क्या सेवा करूँ?', 'हाय, बोलो'],
              right: 1,
              why: 'माताजी shows respect, and the offer of service is warm. The others use तुम or a bare command.',
            },
            {
              do: 'She says she forgot her glasses',
              ask: 'What do you offer?',
              replies: ['आप बोलिए, मैं लिख देता हूँ', 'चश्मा लाइए', 'कल आइए'],
              right: 0,
              why: 'You write what she says, and she checks it. The second and third send her away over something small.',
            },
            {
              do: 'You are unsure how to write her surname',
              ask: 'What do you say?',
              replies: ['मैं अपने हिसाब से लिख देता हूँ', 'आपके नाम की स्पेलिंग क्या है?', 'मैं नाम छोटा कर देता हूँ'],
              right: 1,
              why: 'Ask her to spell it. Writing it your way, or shortening it, would put your guess on her card.',
            },
            {
              do: 'A man in the queue asks for her address, to “send a gift”',
              ask: 'What is the right answer?',
              replies: ['माफ़ कीजिए, यह निजी जानकारी है। आप उनसे ख़ुद पूछ लीजिए', 'जी, यह पता है…', 'मुझे नहीं पता'],
              right: 0,
              why: 'A visitor’s address is private. Say so kindly, and suggest that he ask her. Giving it out, even to be kind, breaks her trust.',
            },
          ],
          record: 'Write the handoff note for this visit in English, using only an initial for her name.',
          after: 'The card is ready, the name is right and her address is safe. That is the front desk done well.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please write your name and address here.', accept: [...dv('अपना नाम और पता यहाँ लिखिए', 'आप अपना नाम और पता यहाँ लिखिए', 'कृपया अपना नाम और पता यहाँ लिखिए'), ...rom('apna', 'naam|nam', 'aur', 'pata', 'yahan|yaha', 'likhiye|likhie'), ...rom(AAP, 'apna', 'naam|nam', 'aur', 'pata', 'yahan|yaha', 'likhiye|likhie'), ...rom('kripya', 'apna', 'naam|nam', 'aur', 'pata', 'yahan|yaha', 'likhiye|likhie')], hint: 'apna naam aur …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Sorry, this is private information.', accept: [...dv('माफ़ कीजिए, यह निजी जानकारी है', 'यह निजी जानकारी है', 'माफ़ कीजिए, यह जानकारी निजी है'), ...rom('maaf|maf', 'kijiye|kijie', 'yeh|yah', 'niji', 'jankari|jaankari', 'hai'), ...rom('yeh|yah', 'niji', 'jankari|jaankari', 'hai'), ...rom('maaf|maf', 'kijiye|kijie', 'yeh|yah', 'jankari|jaankari', 'niji', 'hai')], hint: 'maaf kijiye, yeh …' } },
      { listen: { text: 'यहाँ दस्तख़त कीजिए', ask: 'What is the visitor being asked to do?', replies: ['Sign here', 'Pay here', 'Wait here'], right: 0, why: 'दस्तख़त is a signature, and कीजिए is the polite command. “यहाँ दस्तख़त कीजिए” is what you hear at the end of almost every form.' } },
      { explain: { ask: 'In your own words: why must a front desk keep a visitor’s information private, and what do you say when someone asks for it?', look: ['private', 'address', 'trust', 'ask'], model: 'A form holds a name, an address and a phone number, and the visitor trusted the desk with them. Giving them out, even for a kind reason, can put her at risk. You say politely that it is private information and suggest the person ask her.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Welcome an older stranger with माताजी or बाबूजी, and offer service: “कहिए, मैं आपकी क्या सेवा करूँ?”',
      'Ask for details in polite commands with आप: लिखिए, दस्तख़त कीजिए, दिखाइए. Let the visitor spell her own name.',
      'A visitor’s details are private: say “माफ़ कीजिए, यह निजी जानकारी है” and never read them aloud.',
      'Do not advise on health or law. Point to someone qualified, then write a short handoff note for the next shift.',
    ],
    words: [
      { term: 'पता (patā)', means: 'address', say: 'pu-taa' },
      { term: 'दस्तख़त (dastkhat)', means: 'signature', say: 'dust-khut' },
      { term: 'पहचान-पत्र (pahchān-patra)', means: 'ID card, identity document', say: 'puh-chaan-pu-tr' },
      { term: 'निजी (nijī)', means: 'private, personal', say: 'ni-jee' },
      { term: 'जानकारी (jānkārī)', means: 'information', say: 'jaan-kaa-ree' },
      { term: 'माताजी (mātājī)', means: 'respectful address to an older woman', say: 'maa-taa-jee' },
      { term: 'बाबूजी (bābūjī)', means: 'respectful address to an older man', say: 'baa-boo-jee' },
      { term: 'सेवा (sevā)', means: 'service', say: 'say-vaa' },
      { term: 'कार्ड (kārḍ)', means: 'card', say: 'kaard' },
      { term: 'तैयार (taiyār)', means: 'ready', say: 'tai-yaar' },
    ],
    homework: {
      deed: 'Make a Hindi visitor form, fill it for an imaginary visitor, write a handoff',
      how: '1) On a page or a document, make a visitor form in Hindi with five boxes: नाम, पता, फ़ोन नंबर, तारीख़ and दस्तख़त. 2) Fill it in for an IMAGINARY visitor (never a real person’s details). 3) Write the five lines you would say as you help her fill it in, with आप and polite commands. 4) Write a three-line handoff note in English. 5) Read your lines aloud. Show the form and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hind302-12',
    title: 'On the job: helping a Hindi-speaking family, within limits',
    minutes: 14,
    goals: [
      'Ask which language a family prefers, and ask for a slower pace',
      'Check back what you understood before you act on it',
      'Know what a learner should hand to a professional interpreter',
    ],
    steps: [
      {
        say: 'नमस्ते. This is the last case of the unit. You volunteer at a community pantry. A family arrives, and the mother speaks Hindi with you.',
        board: {
          title: 'HIND 302 · On the job: a family arrives',
          lines: ['Case: a family at a community pantry', 'Tools: a sign-in sheet, a language card, a phone', 'Goal: welcome, understand, know your limits'],
        },
      },
      {
        say: 'Do not assume. Many families from India speak Punjabi, Tamil, Bengali or Gujarati at home, and Hindi second. Ask first, and let them choose.',
        board: {
          title: 'First, ask',
          lines: ['आप किस भाषा में बात करना चाहेंगे?', 'हिंदी, पंजाबी या अंग्रेज़ी?', 'जी, जैसा आपको ठीक लगे।'],
        },
      },
      { phrase: { text: 'आप किस भाषा में बात करना चाहेंगे?', say: 'āp kis bhāṣā meṅ bāt karnā chāheṅge? · aap kis bhaa-shaa men baat kur-naa chaa-hen-geh', means: 'Which language would you like to speak?' } },
      { say: 'Asking is respectful, and it saves you both time. If you wrongly guess Hindi, you may be speaking to a person in a language that tires her.' },
      {
        check: {
          ask: 'A family you do not know arrives. What is the best first question?',
          replies: ['हिंदी तो बोलते ही होंगे?', 'आप किस भाषा में बात करना चाहेंगे?', 'आप कहाँ से हैं?'],
          right: 1,
          why: 'Let them choose. The first assumes Hindi, and the third asks about their origin, which they may not want to discuss at a pantry.',
        },
      },
      {
        say: 'You will still lose the thread sometimes. Say so, and ask for a slower pace. Short, kind words work better than silent nodding.',
        board: {
          title: 'When you are lost',
          lines: ['थोड़ा धीरे बोलिए, मैं अभी सीख रहा हूँ।', 'क्या आप दोबारा बोल देंगे?', 'आप कह रहे हैं कि …, ठीक?', 'क्या मैंने ठीक समझा?'],
        },
      },
      { phrase: { text: 'थोड़ा धीरे बोलिए, मैं अभी सीख रहा हूँ', say: 'thoṛā dhīre bolie, maiṅ abhī sīkh rahā hūṅ · tho-raa dhee-reh bo-li-eh, main ubhi seekh ru-haa hoon', means: 'Please speak a little slower, I am still learning' } },
      { speak: { text: 'क्या आप दोबारा बोल देंगे?', say: 'kyā āp dobārā bol deṅge? · kyaa aap do-baa-raa bol den-geh', means: 'Would you say it again?' } },
      { say: 'Then check back. Repeat what you understood, especially days, numbers and names: “आप कह रहे हैं कि आपको कल फिर आना है, ठीक?” She can fix it at once.' },
      { phrase: { text: 'क्या मैंने ठीक समझा?', say: 'kyā maiṅne ṭhīk samjhā? · kyaa main-neh theek sum-jhaa', means: 'Did I understand correctly?' } },
      { speak: { text: 'आप कह रहे हैं कि आपको कल फिर आना है', say: 'āp kah rahe haiṅ ki āpko kal phir ānā hai · aap keh ru-heh hai(n) ki aap-ko kul phir aa-naa hai', means: 'You are saying that you must come again tomorrow' } },
      {
        check: {
          ask: 'You think she said to come back on Thursday, but dates matter. What do you do?',
          replies: ['Say “ठीक है” and hope', 'Repeat it back: “आप गुरुवार को आएँगी, ठीक?”', 'Write a different date to be safe'],
          right: 1,
          why: 'Repeat the date and ask. She will correct you or confirm. The first leaves a guess, and the third makes a mistake on purpose.',
        },
      },
      {
        say: 'Now the hardest rule. A learner can welcome, sign people in and point the way. Health, law, school and money need someone qualified.',
        board: {
          title: 'Where a learner stops',
          lines: ['Welcome, sign-in, directions: yes', 'Medicine, law, money, school forms: no', 'Hospitals and courts usually provide interpreters', 'Ask for one. Never guess.'],
        },
      },
      { phrase: { text: 'मैं अपने साथी को बुलाता हूँ', say: 'maiṅ apne sāthī ko bulātā hūṅ · main up-neh saa-thee ko bu-laa-taa hoon', means: 'I will call my colleague' } },
      { speak: { text: 'यह दवा की बात है, मैं नर्स को बुलाता हूँ', say: 'yah davā kī bāt hai, maiṅ nars ko bulātā hūṅ · yuh du-vaa kee baat hai, main nurs ko bu-laa-taa hoon', means: 'This is about medicine; I will call the nurse' } },
      { say: 'In the U.S., hospitals and courts usually give a trained interpreter, often by phone or video, free. Families may ask for one, and so should you.' },
      { say: 'Offer water, a chair and a smile while you wait. Small kindnesses matter most to a family that is tired, hungry or unsure how things work here.' },
      { say: 'A child may speak English better than the parents. Do not make a child interpret for adults: it puts too much on them. Ask for a trained helper.' },
      { say: 'Respect the family. Do not ask why they need help, or about their papers. Speak to the adult, not about her, and use आप with every grown person.' },
      {
        say: 'Close the case with a note to your supervisor. Say what was needed, what you did, and what you passed on. Do not write down more than you have to.',
        board: {
          title: 'Handoff to the supervisor',
          lines: ['Family of three, prefers Hindi', 'Needs: food box; asked about a school form', 'I sent the school form to Ms. Lee', 'Please call them back on Thursday'],
        },
      },
      { say: 'Come to the swing. Sarla Aunty has a guest family tonight, and she needs a helper who knows when to ask and when to step back.' },
      {
        lab: {
          title: 'A family at the swing',
          at: 1,
          intro: 'Come to the swing. A mother and her two children are sitting with Sarla Aunty. You are the helper, and you go through each moment.',
          steps: [
            {
              do: 'The family sits down and waits for you',
              ask: 'What do you ask first?',
              replies: ['आप हिंदी तो बोलते ही होंगे?', 'आप किस भाषा में बात करना चाहेंगे?', 'English only, please'],
              right: 1,
              why: 'Let them choose the language. The first assumes, and the third closes the door.',
            },
            {
              do: 'The mother speaks fast, and you miss it',
              ask: 'What do you say?',
              replies: ['जी, थोड़ा धीरे बोलिए, मैं अभी सीख रहा हूँ', 'हाँ हाँ, समझ गया', 'फिर से मत बोलिए'],
              right: 0,
              why: 'Ask for a slower pace and say you are learning. Saying “समझ गया” when you did not is how mistakes begin.',
            },
            {
              do: 'She asks what dose of a medicine her child should take',
              ask: 'What do you do?',
              replies: ['मैं अंदाज़े से बताता हूँ', 'आप दो गोली ले लीजिए', 'यह दवा की बात है, मैं नर्स को बुलाता हूँ'],
              right: 2,
              why: 'A dose is a medical matter, and a learner must never guess it. Call the nurse or a trained interpreter.',
            },
            {
              do: 'A trained interpreter joins by phone',
              see: 'You step back and hand over the phone and the sign-in sheet. A learner helps with the welcome. The interpreter handles the words that matter. You say: “धन्यवाद.”',
            },
          ],
          record: 'Write three things you could do for this family yourself, and three you would hand to someone qualified.',
          after: 'You helped, and you stepped back at the right moment. Both are part of the job.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please speak a little slower. I am still learning.', accept: [...dv('थोड़ा धीरे बोलिए, मैं अभी सीख रहा हूँ', 'थोड़ा धीरे बोलिए, मैं अभी सीख रही हूँ', 'कृपया थोड़ा धीरे बोलिए, मैं अभी सीख रहा हूँ', 'कृपया थोड़ा धीरे बोलिए, मैं अभी सीख रही हूँ'), ...rom('thoda|thora', 'dheere|dhire|dhiire', 'boliye|boliyae', 'main|mai|mein', 'abhi', 'seekh|sikh', 'raha|rahi', 'hoon|hun|hu'), ...rom('kripya', 'thoda|thora', 'dheere|dhire', 'boliye', 'main|mai|mein', 'abhi', 'seekh|sikh', 'raha|rahi', 'hoon|hun|hu')], hint: 'thoda dheere …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Which language would you like to speak? (polite)', accept: [...dv('आप किस भाषा में बात करना चाहेंगे', 'आप किस भाषा में बात करना चाहेंगी', 'आप कौन सी भाषा में बात करना चाहेंगे', 'आप कौन सी भाषा में बात करना चाहेंगी'), ...rom(AAP, 'kis|kaun si', 'bhasha|bhaasha', 'mein|me', 'baat', 'karna', 'chahenge|chahengi')], hint: 'aap kis bhasha …' } },
      { listen: { text: 'मैं अपने साथी को बुलाता हूँ', ask: 'What does the speaker do?', replies: ['Calls a colleague to help', 'Leaves the building', 'Calls a taxi'], right: 0, why: 'साथी is a companion, here a colleague, and बुलाता हूँ is “I call.” A good helper says it when a case is beyond them.' } },
      { explain: { ask: 'In your own words: what can a Hindi learner do for a family at a pantry, and what must a professional handle?', look: ['welcome', 'interpreter', 'medical', 'guess'], model: 'A learner can welcome people, ask which language they prefer, speak slowly, check back what was said and point the way. Health, law, money and school matters need someone qualified, and a trained interpreter is better than a guess. A good helper says so and calls a colleague.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Ask first: “आप किस भाषा में बात करना चाहेंगे?” Never assume that every family from India speaks Hindi first.',
      'When lost, ask for a slower pace, say you are still learning, then check back dates and numbers: “क्या मैंने ठीक समझा?”',
      'A learner welcomes, signs in and points the way. Medicine, law, money and school forms go to someone qualified.',
      'Hospitals and courts usually provide trained interpreters. Ask for one, and write a short handoff note for your supervisor.',
    ],
    words: [
      { term: 'भाषा (bhāṣā)', means: 'language', say: 'bhaa-shaa' },
      { term: 'धीरे (dhīre)', means: 'slowly, softly', say: 'dhee-reh' },
      { term: 'सीखना (sīkhnā)', means: 'to learn', say: 'seekh-naa' },
      { term: 'साथी (sāthī)', means: 'companion, colleague', say: 'saa-thee' },
      { term: 'दवा (davā)', means: 'medicine', say: 'du-vaa' },
      { term: 'दुभाषिया (dubhāṣiyā)', means: 'interpreter', say: 'du-bhaa-shi-yaa' },
      { term: 'परिवार (parivār)', means: 'family', say: 'pu-ri-vaar' },
      { term: 'बुलाना (bulānā)', means: 'to call, to summon', say: 'bu-laa-naa' },
      { term: 'पंजाबी (pañjābī)', means: 'Punjabi', say: 'pun-jaa-bee' },
      { term: 'अंग्रेज़ी (aṅgrezī)', means: 'English', say: 'ung-ray-zee' },
    ],
    homework: {
      deed: 'Make a one-page language help card with eight Hindi phrases',
      how: '1) On one page, write eight Hindi phrases a helper needs: which language, speak slowly, say it again, I am still learning, did I understand correctly, I will call my colleague, thank you, sorry. 2) Write each in Devanagari with how it is said, and the meaning beneath. 3) Add three phrases of your own from this unit. 4) Read the card aloud, and test it on a classmate or a Hindi-speaking friend. 5) Keep it where you would use it. Show the card.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hind302-13',
    title: 'Your project: plan a recorded Hindi conversation',
    minutes: 13,
    goals: [
      'Choose a conversation partner and ask permission to record',
      'Write the questions, the opening and the closing of a three-minute talk',
      'List the phrases that will rescue you when you are lost',
    ],
    steps: [
      {
        say: 'नमस्ते. For the last four lessons you build one thing you can keep: a real Hindi conversation, recorded, with a one-page card. Today we plan it.',
        board: {
          title: 'HIND 302 · Your project',
          lines: ['13  plan it', '14  have it and record it', '15  listen back, fix it, improve it', '16  finish it, show it, name it', 'You keep a recording and a one-page card'],
        },
      },
      {
        say: 'First, a partner. A Hindi-speaking friend, relative, neighbor or coworker is best. A classmate works too. Never record a stranger.',
        board: {
          title: 'Choosing a partner',
          lines: ['A friend, relative, neighbor or coworker', 'Or a classmate who also speaks Hindi', 'No partner? Role-play, or record both parts', 'Online: video calls only, no address or money'],
        },
      },
      { say: 'Ask in a warm and respectful way. Use आप with an elder or a stranger. Say how long it takes, and that it is for your study.' },
      { phrase: { text: 'क्या आप मेरे साथ हिंदी में बात करेंगे?', say: 'kyā āp mere sāth hindī meṅ bāt kareṅge? · kyaa aap may-reh saath hin-dee men baat ka-ren-geh', means: 'Will you talk with me in Hindi?' } },
      { speak: { text: 'क्या आप मेरे साथ हिंदी में बात करेंगे?', say: 'kyā āp mere sāth hindī meṅ bāt kareṅge? · kyaa aap may-reh saath hin-dee men baat ka-ren-geh', means: 'Will you talk with me in Hindi?' } },
      { say: 'If your partner lives far away, a phone or video call works. Say the same things, and ask permission at the very start of the call.' },
      { say: 'Before you record, ask permission, and say what it is for. People are generous when they know the purpose. Nobody is recorded in secret.' },
      {
        say: 'Say it plainly, and then wait for the answer. If they say no, or are unsure, you simply do not record. You may still talk, and take notes.',
        board: {
          title: 'Asking permission',
          lines: ['क्या मैं इसे रिकॉर्ड कर लूँ?', 'सिर्फ़ मेरी पढ़ाई के लिए।', 'आप कहें तो मैं बंद कर दूँगा।', 'Only record if the answer is a clear yes'],
        },
      },
      { phrase: { text: 'क्या मैं इसे रिकॉर्ड कर लूँ?', say: 'kyā maiṅ ise rikārḍ kar lūṅ? · kyaa main i-seh ri-kord kur loon', means: 'May I record it?' } },
      { speak: { text: 'सिर्फ़ मेरी पढ़ाई के लिए', say: 'sirf merī paṛhāī ke lie · sirf may-ree pu-rhaa-ee keh li-eh', means: 'Only for my study' } },
      {
        check: {
          ask: 'Your partner has agreed to talk. What do you do before pressing record?',
          replies: ['Start recording, and tell them afterwards', 'Ask permission to record, and say what it is for', 'Record only if you are sure they will not mind'],
          right: 1,
          why: 'Ask first and say the purpose. Recording without asking is unkind, and in some places it is illegal. A clear yes is the only yes.',
        },
      },
      {
        say: 'Choose a topic you can hold: your family, a festival, your day and your work. Then build in the skills of the class, so the recording shows them.',
        board: {
          title: 'The checklist for your conversation',
          lines: ['One “you”, kept the whole way (आप)', 'A title: चाचा जी, आंटी, मैडम', 'जी, and a plural verb for a respected person', 'One hosting exchange: offer, refuse, insist', 'One English noun in Hindi grammar'],
        },
      },
      { say: 'Now write eight questions for your partner. Keep them simple, and in आप. Questions about their family and their favorite things always work.' },
      { phrase: { text: 'आपका पसंदीदा त्योहार कौन सा है?', say: 'āpkā pasandīdā tyohār kaun sā hai? · aap-kaa pu-sun-dee-daa tyo-haar kown saa hai', means: 'Which is your favorite festival?' } },
      { speak: { text: 'आपके घर में कौन-कौन हैं?', say: 'āpke ghar meṅ kaun-kaun haiṅ? · aap-keh ghur men kown-kown hai(n)', means: 'Who is in your family at home?' } },
      {
        check: {
          ask: 'Your partner is an older relative. Which question follows the checklist?',
          replies: ['तेरा पसंदीदा त्योहार कौन सा है?', 'तुम्हारा पसंदीदा त्योहार कौन सा है?', 'आपका पसंदीदा त्योहार कौन सा है?'],
          right: 2,
          why: 'An older relative gets आप and आपका. तेरा is for a child or a very close friend, and तुम्हारा is for an equal.',
        },
      },
      {
        say: 'Plan the shape of three minutes. Write the opening and the closing in full, and only the key words for the middle. A rehearsed script sounds stiff.',
        board: {
          title: 'The shape of three minutes',
          lines: ['0:00  greeting, thanks, who you are', '0:30  two lines about you', '1:00  three questions for your partner', '2:30  a hosting exchange (tea?)', '3:00  thanks and goodbye'],
        },
      },
      { say: 'Make a rescue list: six phrases for when you are lost. “इसे हिंदी में क्या कहते हैं?” and “थोड़ा धीरे बोलिए” are the two that do the most work.' },
      { phrase: { text: 'इसे हिंदी में क्या कहते हैं?', say: 'ise hindī meṅ kyā kahte haiṅ? · i-seh hin-dee men kyaa kuh-teh hai(n)', means: 'What is this called in Hindi?' } },
      { say: 'Gear is simple. Use the voice recorder on your phone. Sit in a quiet room, test ten seconds, and keep a page of notes beside you. That is all.' },
      { say: 'Let us practise the plan on the swing. Sarla Aunty plays your partner, and each step tests one part of the plan you just made.' },
      {
        lab: {
          title: 'Planning with Sarla Aunty',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has agreed to be your partner. We will test the opening, the permission and the first question.',
          steps: [
            {
              do: 'You sit down and begin',
              ask: 'Which opening is best?',
              replies: ['नमस्ते आंटी। आपने समय दिया, इसके लिए धन्यवाद', 'हाय, चलो शुरू करो', 'चलिए रिकॉर्ड करते हैं'],
              right: 0,
              why: 'Greet her by title, and thank her for her time. The other two start with orders and skip the person.',
            },
            {
              do: 'You want to record',
              ask: 'Which request is best?',
              replies: ['मैं रिकॉर्ड कर रहा हूँ', 'क्या मैं इसे रिकॉर्ड कर लूँ? सिर्फ़ मेरी पढ़ाई के लिए', 'रिकॉर्ड कर लेता हूँ, ठीक है?'],
              right: 1,
              why: 'Ask a real question, and give the purpose. The first just announces, and the third asks a yes you cannot refuse.',
            },
            {
              do: 'You ask your first question',
              ask: 'Which one follows the checklist for an elder?',
              replies: ['तुम्हारा पसंदीदा त्योहार कौन सा है?', 'आपका पसंदीदा त्योहार कौन सा है?', 'तेरा पसंदीदा त्योहार कौन सा है?'],
              right: 1,
              why: 'आप and आपका, kept the whole way. The others use तुम and तू, which are wrong for an elder.',
            },
            {
              do: 'The plan is done',
              see: 'Aunty smiles and says: “अरे, पहले चाय पी लो, फिर बात करेंगे!” Your plan fits on one page: the opening, eight questions, the hosting exchange and six rescue phrases.',
            },
          ],
          record: 'Write your opening line, your permission line and your first three questions.',
          after: 'The plan is ready, and so are you. The next lesson is the conversation itself.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): May I record this? Only for my study.', accept: [...dv('क्या मैं इसे रिकॉर्ड कर लूँ? सिर्फ़ मेरी पढ़ाई के लिए', 'क्या मैं इसे रिकॉर्ड कर लूँ', 'क्या मैं इसे रिकॉर्ड कर लूँ सिर्फ़ पढ़ाई के लिए', 'क्या मैं इसे रिकॉर्ड कर सकता हूँ'), ...rom(KYA, 'main|mai|mein', 'ise', 'record|rikord', 'kar', 'loon|lun', 'sirf|sirph', 'meri', 'padhai|padhaai', 'ke', 'liye'), ...rom(KYA, 'main|mai|mein', 'ise', 'record|rikord', 'kar', 'loon|lun'), ...rom(KYA, 'main|mai|mein', 'ise', 'record|rikord', 'kar', 'loon|lun', 'sirf|sirph', 'padhai|padhaai', 'ke', 'liye')], hint: 'kya main ise record …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Will you talk with me in Hindi for ten minutes? (polite)', accept: [...dv('क्या आप मेरे साथ दस मिनट हिंदी में बात करेंगे', 'क्या आप मेरे साथ दस मिनट हिंदी में बात करेंगी'), ...rom(KYA, AAP, 'mere', 'saath|sath', 'das', 'minute|minat|mint', 'hindi', 'mein|me', 'baat', 'karenge|karengi')], hint: 'kya aap mere saath …' } },
      { listen: { text: 'क्या मैं इसे रिकॉर्ड कर लूँ?', ask: 'What is the speaker asking?', replies: ['Permission to record', 'Whether the light is on', 'What time it is'], right: 0, why: 'रिकॉर्ड कर लूँ is “shall I record it?” The कर लेना form (कर लूँ) is the paired verb from HIND 301, here asking leave.' } },
      { note: { prompt: 'Write your opening line, your permission line and three questions for your partner in Hindi. Use आप.', example: 'नमस्ते आंटी, आपका धन्यवाद। क्या मैं इसे रिकॉर्ड कर लूँ? आपके घर में कौन-कौन हैं?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a real partner who agrees, and ask in Hindi with आप: “क्या आप मेरे साथ दस मिनट हिंदी में बात करेंगे?”',
      'Ask permission to record and say what it is for: “क्या मैं इसे रिकॉर्ड कर लूँ? सिर्फ़ मेरी पढ़ाई के लिए.” Record only on a clear yes.',
      'Build in the checklist: one “you” kept the whole way, a title, जी and plural verbs, a hosting exchange, one English noun.',
      'Write the opening, the closing, eight questions and a rescue list; give the middle only key words.',
    ],
    words: [
      { term: 'बातचीत (bātchīt)', means: 'conversation', say: 'baat-cheet' },
      { term: 'रिकॉर्ड करना (rikārḍ karnā)', means: 'to record', say: 'ri-kord kur-naa' },
      { term: 'अनुमति (anumati)', means: 'permission', say: 'u-nu-mu-ti' },
      { term: 'पसंदीदा (pasandīdā)', means: 'favorite', say: 'pu-sun-dee-daa' },
      { term: 'त्योहार (tyohār)', means: 'festival', say: 'tyo-haar' },
      { term: 'योजना (yojanā)', means: 'plan', say: 'yo-ju-naa' },
      { term: 'सवाल (savāl)', means: 'question', say: 'su-vaal' },
      { term: 'साथ (sāth)', means: 'with, together', say: 'saath' },
      { term: 'पढ़ाई (paṛhāī)', means: 'studies, studying', say: 'pu-rhaa-ee' },
      { term: 'मिनट (minaṭ)', means: 'minute', say: 'mi-nut' },
    ],
    homework: {
      deed: 'Plan your Hindi conversation: partner, permission and eight questions',
      how: '1) Choose a partner and ask them, in Hindi if you can, whether they would talk with you for ten minutes. Fix a day. 2) Write your permission line in Hindi and say it aloud. 3) Write eight Hindi questions in आप, and two things you will tell them about yourself. 4) Write the opening and closing lines in full. 5) Make a rescue list of six phrases. If you have no partner, plan a role-play with a classmate or friend instead. Keep it to one page. Show the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hind302-14',
    title: 'Your project: have the conversation and record it',
    minutes: 13,
    goals: [
      'Run a three-to-five-minute conversation in Hindi from greeting to goodbye',
      'Keep going when you lose a word, without stopping to fix it',
      'Save the recording and write down what went well and what did not',
    ],
    steps: [
      {
        say: 'नमस्ते. Today the plan becomes a real conversation. Three to five minutes is plenty. A single take is fine, and it does not need to be perfect.',
        board: {
          title: 'HIND 302 · Your project: record it',
          lines: ['Today: the conversation itself', '3–5 minutes; one take is fine', 'Stay in आप; use your rescue phrases', 'Thank your partner; listen later'],
        },
      },
      { say: 'Set up: a quiet room, the phone flat on a table between you, and a ten-second test. Record sound only. Let your partner hear a little of it back.' },
      { phrase: { text: 'मैं रिकॉर्डिंग शुरू कर रहा हूँ', say: 'maiṅ rikārḍiṅg śurū kar rahā hūṅ · main ri-kor-ding shu-roo kur ru-haa hoon', means: 'I am starting the recording' } },
      { say: 'Speak slowly, in short sentences. Listening is half the work. Sounds like “अच्छा” and “जी” show you follow, and keep your partner talking.' },
      {
        say: 'Keep it going with a few small phrases. They are all you need to turn two lines into two minutes. Learn them like a song.',
        board: {
          title: 'Keep it going',
          lines: ['जी, अच्छा।', 'फिर क्या हुआ?', 'यह तो बहुत अच्छा है!', 'इसे हिंदी में क्या कहते हैं?'],
        },
      },
      { speak: { text: 'फिर क्या हुआ?', say: 'phir kyā huā? · phir kyaa hu-aa', means: 'And then what happened?' } },
      { phrase: { text: 'यह तो बहुत अच्छा है!', say: 'yah to bahut acchā hai! · yuh to buh-hut uch-chaa hai', means: 'Oh, that is very nice!' } },
      {
        check: {
          ask: 'You lose a word in the middle of a sentence. What is the best move?',
          replies: ['Stop the recording and start again', 'Ask: “इसे हिंदी में क्या कहते हैं?”', 'Switch to English for the rest'],
          right: 1,
          why: 'Asking for the word is a real skill, and it makes the conversation better. Starting again or switching languages throws the practice away.',
        },
      },
      { say: 'If you are nervous, say so: “मैं थोड़ा घबरा रहा हूँ.” People smile, and the nerves ease at once. Most partners are glad you are trying.' },
      { say: 'Do not stop to fix mistakes. Let the recording run. You will find the slips when you listen back. Today the goal is a real talk, not a perfect one.' },
      {
        say: 'Now the hosting moment. Offer your partner chai or water, and let the custom run: a refusal, an insistence, an acceptance. Now you are the host.',
        board: {
          title: 'The hosting moment',
          lines: ['आप चाय लेंगे?', 'जी नहीं, रहने दीजिए।', 'अरे, लीजिए ना, थोड़ा सा।', 'जी, थोड़ा सा। धन्यवाद।'],
        },
      },
      { speak: { text: 'आप चाय लेंगे?', say: 'āp chāy leṅge? · aap chaay len-geh', means: 'Will you have tea?' } },
      { phrase: { text: 'अरे, लीजिए ना, थोड़ा सा', say: 'are, lījie nā, thoṛā sā · uh-reh, lee-jee-eh naa, tho-raa saa', means: 'Oh, do have a little' } },
      {
        check: {
          ask: 'You offer chai, and your partner says, “नहीं-नहीं, रहने दीजिए.” What does a good host do?',
          replies: ['Put the cup away at once', 'Insist warmly, once or twice', 'Stop the recording'],
          right: 1,
          why: 'The first refusal is part of the custom. A good host insists warmly once or twice, and then accepts the answer with a smile.',
        },
      },
      {
        say: 'Close warmly. Thank your partner, tell them what you enjoyed, and say goodbye with respect. A good ending is what they remember.',
        board: {
          title: 'Closing',
          lines: ['आपका बहुत-बहुत धन्यवाद।', 'मुझे बहुत अच्छा लगा।', 'फिर बात करेंगे।', 'नमस्ते!'],
        },
      },
      { speak: { text: 'आपका बहुत-बहुत धन्यवाद', say: 'āpkā bahut-bahut dhanyavād · aap-kaa buh-hut buh-hut dhun-yuh-vaad', means: 'Thank you very much' } },
      { phrase: { text: 'मुझे बहुत अच्छा लगा', say: 'mujhe bahut acchā lagā · mu-jheh buh-hut uch-chaa lug-aa', means: 'I enjoyed it very much' } },
      { say: 'Afterwards, stop the recording, name the file with the date, and write three notes at once: what went well, what you missed, and new words you heard.' },
      { say: 'A smile, eye contact and a nod are part of the talk too. The recording hears only your voice, but your partner sees and feels the rest.' },
      { say: 'No partner? Record yourself in both parts, or role-play with a friend. A recording of you asking and answering still shows you what to fix.' },
      { say: 'Let us rehearse on the swing. Sarla Aunty is sitting, and she will be the partner. She talks, and you hold the talk together.' },
      {
        lab: {
          title: 'The conversation on the swing',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty is here with her tea. This is your three minutes. Hold the conversation, from the greeting to the goodbye.',
          steps: [
            {
              do: 'Aunty says: “आओ बेटा, बैठो। चाय पियोगे?”',
              ask: 'What is a warm reply?',
              replies: ['पी लूँगा, हाँ', 'जी, थोड़ी सी, धन्यवाद आंटी', 'नहीं, मैं नहीं पीता'],
              right: 1,
              why: 'A small yes with thanks and her title is warm. The first is blunt, and a flat no is cold.',
            },
            {
              do: 'She talks about Diwali, and you do not know a word',
              ask: 'What do you say?',
              replies: ['आंटी, रुकिए, मैं रिकॉर्डिंग बंद करता हूँ', 'English please', 'आंटी, इसे हिंदी में क्या कहते हैं?'],
              right: 2,
              why: 'Ask for the word, with her title, and the talk goes on. The others end the practice.',
            },
            {
              do: 'She says the swings come out in the rainy month of sāvan',
              see: 'You nod, say “अच्छा! फिर क्या हुआ?”, and she tells you more. Listening is half the project, and you can hear that you are following.',
            },
            {
              do: 'Time to close the conversation',
              ask: 'How do you end it?',
              replies: ['चलिए, बस हो गया', 'आपका बहुत-बहुत धन्यवाद, आंटी। मुझे बहुत अच्छा लगा', 'ठीक है, बाय'],
              right: 1,
              why: 'Thanks, her title and a word about what you enjoyed. The other two are abrupt.',
            },
          ],
          record: 'Write the three notes: what went well, what you missed, and the new words you heard.',
          after: 'A whole conversation, held to the end. Your own will be different, but it works the same way.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): What is this called in Hindi?', accept: [...dv('इसे हिंदी में क्या कहते हैं', 'इसको हिंदी में क्या कहते हैं', 'हिंदी में इसे क्या कहते हैं', 'हिंदी में इसको क्या कहते हैं'), ...rom('ise|isko', 'hindi', 'mein|me', KYA, 'kehte|kahte', HAIN), ...rom('hindi', 'mein|me', 'ise|isko', KYA, 'kehte|kahte', HAIN)], hint: 'ise hindi mein …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Thank you very much. I enjoyed it very much.', accept: [...dv('आपका बहुत-बहुत धन्यवाद, मुझे बहुत अच्छा लगा', 'आपका बहुत धन्यवाद, मुझे बहुत अच्छा लगा', 'आपका बहुत-बहुत शुक्रिया, मुझे बहुत अच्छा लगा'), ...rom('aapka|apka', 'bahut-bahut|bahut bahut|bahut', 'dhanyavad|dhanyawad|shukriya', 'mujhe', 'bahut', 'accha|acha', 'laga')], hint: 'aapka bahut dhanyavad …' } },
      { listen: { text: 'फिर क्या हुआ?', ask: 'What does the speaker want?', replies: ['To hear what happened next', 'To know the time', 'To end the talk'], right: 0, why: 'फिर क्या हुआ? is the listener’s favorite question: “and then what happened?” It tells the speaker to go on.' } },
      { note: { prompt: 'Right after your conversation, write three notes: what went well, what you missed, and any new words you heard.', example: 'Went well: the opening. Missed: the word for “festival”. New: त्योहार.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Set up a quiet room and a ten-second test; record sound only; speak slowly and in short sentences.',
      'Keep it going with small phrases: जी, अच्छा; फिर क्या हुआ?; and when you lose a word, “इसे हिंदी में क्या कहते हैं?”',
      'Do not stop to fix mistakes. A real, imperfect talk is worth more than a clean, stopped one.',
      'Include a hosting moment, close with thanks and goodbye, name the file, and write three notes at once.',
    ],
    words: [
      { term: 'रिकॉर्डिंग (rikārḍiṅg)', means: 'recording', say: 'ri-kor-ding' },
      { term: 'शुरू (śurū)', means: 'start, beginning', say: 'shu-roo' },
      { term: 'आवाज़ (āvāz)', means: 'voice, sound', say: 'aa-vaaz' },
      { term: 'फ़ाइल (fāil)', means: 'file', say: 'fail' },
      { term: 'बंद (band)', means: 'closed, stopped', say: 'bund' },
      { term: 'सुनना (sunnā)', means: 'to listen, to hear', say: 'sun-naa' },
      { term: 'शब्द (śabd)', means: 'word', say: 'shubd' },
      { term: 'मदद (madad)', means: 'help', say: 'mu-dud' },
      { term: 'सावन (sāvan)', means: 'the rainy month, July–August', say: 'saa-vun' },
      { term: 'झूला (jhūlā)', means: 'swing', say: 'jhoo-laa' },
    ],
    homework: {
      deed: 'Hold and record your three-to-five-minute Hindi conversation',
      how: '1) Set up in a quiet room, test ten seconds, and ask your partner’s permission again out loud. 2) Hold the conversation: greet, two lines about you, your questions, one hosting moment (offer chai or water), thanks and goodbye. Aim for three to five minutes. 3) If you lose a word, ask “इसे हिंदी में क्या कहते हैं?” and carry on. 4) Save the file with the date. 5) Write three notes at once: what went well, what you missed, new words. Show the file and the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hind302-15',
    title: 'Your project: listen back, find the slips, improve it',
    minutes: 13,
    goals: [
      'Check a recording against a short list of the mistakes people really make',
      'Ask your partner for feedback, and take it kindly',
      'Re-record the weakest minute and hear the difference',
    ],
    steps: [
      {
        say: 'नमस्ते. You have a recording. Today you become your own teacher. You listen, find three slips, fix them and record the weakest minute again.',
        board: {
          title: 'HIND 302 · Your project: improve it',
          lines: ['1  listen once without stopping', '2  write out ten lines', '3  check each against the list', '4  fix three; ask your partner', '5  re-record the weakest minute'],
        },
      },
      { say: 'First, listen to the whole thing once without stopping. You will hear your own voice, and that is strange for everybody. Note where you felt sure.' },
      { say: 'Then write out ten lines of what you said. Write them in Devanagari if you can, or in Roman letters if you cannot yet. Leave space between the lines.' },
      {
        say: 'Now check each line against this list. These are the five mistakes that learners really make in conversation, in the order they appear.',
        board: {
          title: 'The checklist',
          lines: ['1  one “you”, kept the whole way', '2  verb matches the “you” and the gender', '3  with ने, the verb follows the thing', '4  plural verb for a respected person', '5  mixed pairs, like आप … हो'],
        },
      },
      {
        say: 'Here are four real fixes. Read them aloud, and notice which of the five each one belongs to. Most slips are one of these.',
        board: {
          title: 'Four common fixes',
          lines: ['आप कैसे हो? → आप कैसे हैं?', 'तुम कब आया? → तुम कब आए?', 'मेरी दादी जी आ रहा है → आ रही हैं', 'पिताजी ने खाना खाए → खाना खाया'],
        },
      },
      {
        check: {
          ask: 'You hear yourself say “मेरी दादी जी आ रही है.” What is the best respectful fix?',
          replies: ['मेरी दादी जी आ रही हैं', 'मेरे दादी जी आ रहे हैं', 'मेरी दादी जी आ रहा है'],
          right: 0,
          why: 'दादी जी is feminine, so आ रही, and respect puts the verb in the plural: हैं. The second changes the gender, and the third is masculine and singular.',
        },
      },
      { say: 'Do not fix everything. Pick three slips, the ones that matter most or repeat. Write each corrected, and say the right form aloud five times.' },
      { phrase: { text: 'मैं इसे दोबारा बोलता हूँ', say: 'maiṅ ise dobārā boltā hūṅ · main i-seh do-baa-raa bol-taa hoon', means: 'I will say it again' } },
      { speak: { text: 'मैं इसे दोबारा बोलता हूँ', say: 'maiṅ ise dobārā boltā hūṅ · main i-seh do-baa-raa bol-taa hoon', means: 'I will say it again' } },
      { say: 'Slips sound different on a recording. Words you said without thinking show up clearly, and so do the good ones. Notice those too.' },
      { say: 'Your phone’s Hindi voice typing is a free tool. Speak a sentence into it. If it writes what you meant, your speech was clear. If not, listen to why.' },
      {
        say: 'Next, ask your partner. A real speaker hears things you cannot. Ask with an open question, listen without arguing, and thank them.',
        board: {
          title: 'Asking for feedback',
          lines: ['मेरी हिंदी में क्या ग़लतियाँ हैं?', 'कृपया मेरी ग़लतियाँ बताइए।', 'आपकी मदद के लिए धन्यवाद।', 'Write down their words; do not argue'],
        },
      },
      { phrase: { text: 'मेरी हिंदी में क्या ग़लतियाँ हैं?', say: 'merī hindī meṅ kyā ġalatiyāṅ haiṅ? · may-ree hin-dee men kyaa gha-lu-ti-yaa(n) hai(n)', means: 'What mistakes are there in my Hindi?' } },
      { phrase: { text: 'कृपया मेरी ग़लतियाँ बताइए', say: 'kṛpayā merī ġalatiyāṅ batāie · kri-puh-yaa may-ree gha-lu-ti-yaa(n) bu-taa-ee-eh', means: 'Please tell me my mistakes' } },
      { speak: { text: 'कृपया मेरी ग़लतियाँ बताइए', say: 'kṛpayā merī ġalatiyāṅ batāie · kri-puh-yaa may-ree gha-lu-ti-yaa(n) bu-taa-ee-eh', means: 'Please tell me my mistakes' } },
      {
        check: {
          ask: 'Your partner says one of your sentences sounded stiff. What do you do?',
          replies: ['Argue that it was grammatical', 'Ask how they would say it, and write that down', 'Delete the recording'],
          right: 1,
          why: 'A correct sentence can still sound stiff, and a native speaker knows how people really say it. Write it down, thank them, and use it.',
        },
      },
      { phrase: { text: 'आपकी मदद के लिए धन्यवाद', say: 'āpkī madad ke lie dhanyavād · aap-kee mu-dud keh li-eh dhun-yuh-vaad', means: 'Thank you for your help' } },
      { speak: { text: 'मैं इसे फिर से बोलता हूँ', say: 'maiṅ ise phir se boltā hūṅ · main i-seh phir seh bol-taa hoon', means: 'I will say it once more' } },
      {
        say: 'Last, record the weakest minute again, on the same topic, with your three fixes. Put the two takes side by side and write what changed.',
        board: {
          title: 'Compare the takes',
          lines: ['Take 1: three slips found', 'Take 2: fixed ___, still missing ___', 'Write one line on what changed', 'Keep both files'],
        },
      },
      { say: 'You will still make slips. Every speaker does, in every language. What matters is being understood, being polite, and going on.' },
      { say: 'Over at the posters, Imran has pinned a transcript with mistakes in red. Come and mark them up, the way you will mark your own.' },
      {
        lab: {
          title: 'Marking up a transcript',
          at: 2,
          intro: 'Come to the film posters. Imran has pinned a student’s transcript with four lines marked in red. Choose the right fix for each.',
          steps: [
            {
              do: 'Line 1: “आप कहाँ जा रहे हो?”, said to an elder',
              ask: 'Which fix keeps the pair?',
              replies: ['आप कहाँ जा रहे हैं?', 'तुम कहाँ जा रहे हैं?', 'आप कहाँ जाता हो?'],
              right: 0,
              why: 'आप goes with the plural हैं. The second changes the “you” and keeps the wrong half, and the third breaks the verb.',
            },
            {
              do: 'Line 2: “मेरी दादी जी आ रहा है”',
              ask: 'Which fix is respectful and correct?',
              replies: ['मेरे दादी जी आ रहे हैं', 'मेरी दादी जी आ रही हैं', 'मेरी दादी जी आ रहे हैं'],
              right: 1,
              why: 'The woman is feminine, so मेरी and आ रही, and respect gives हैं. The others use masculine endings.',
            },
            {
              do: 'Line 3: “दादा जी ने रोटी खाया”',
              ask: 'Which fix follows the ने rule?',
              replies: ['दादा जी ने रोटी खाए', 'दादा जी ने रोटी खाईं', 'दादा जी ने रोटी खाई'],
              right: 2,
              why: 'With ने the verb follows the thing: रोटी is feminine singular, so खाई. There is no plural for respect here.',
            },
            {
              do: 'Imran looks at your corrections',
              see: 'He says: “You do not need every slip gone. Pick three, fix them, record again. I repaint a letter three times, and it is still a poster.”',
            },
          ],
          record: 'Write the three slips you will fix in your own recording, and the correct sentence for each.',
          after: 'Marked up, fixed and ready. Your own recording will go the same way, line by line.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please tell me my mistakes.', accept: [...dv('कृपया मेरी ग़लतियाँ बताइए', 'मेरी ग़लतियाँ बताइए', 'आप मेरी ग़लतियाँ बताइए', 'कृपया मेरी ग़लतियाँ बताइये'), ...rom('kripya', 'meri', 'galtiyan|galatiyan|ghalatiyan|galtiyaan|galatiyaan|ghalatiyaan|galtiya|galatiya', 'bataiye|bataaiye'), ...rom('meri', 'galtiyan|galatiyan|ghalatiyan|galtiyaan|galatiyaan|ghalatiyaan|galtiya|galatiya', 'bataiye|bataaiye'), ...rom(AAP, 'meri', 'galtiyan|galatiyan|ghalatiyan|galtiyaan|galatiyaan|ghalatiyaan|galtiya|galatiya', 'bataiye|bataaiye')], hint: 'kripya meri …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will say it again.', accept: [...dv('मैं इसे दोबारा बोलता हूँ', 'मैं इसे दोबारा बोलती हूँ', 'मैं इसे फिर से बोलता हूँ', 'मैं इसे फिर से बोलती हूँ', 'मैं इसे दोबारा बोलूँगा', 'मैं इसे दोबारा बोलूँगी'), ...rom('main|mai|mein', 'ise', 'dobara|dubara|phir se|fir se', 'bolta|bolti', 'hoon|hun|hu'), ...rom('main|mai|mein', 'ise', 'dobara|dubara|phir se|fir se', 'bolunga|bolungi')], hint: 'main ise dobara …' } },
      { listen: { text: 'आपकी हिंदी बहुत अच्छी है', ask: 'What did the speaker say?', replies: ['Your Hindi is very good', 'Your Hindi is very slow', 'You speak Hindi too fast'], right: 0, why: 'अच्छी matches the feminine word हिंदी. It is a kind compliment, and a modest reply is “जी, बस थोड़ी-बहुत.”' } },
      { note: { prompt: 'Write the three slips you will fix in your own recording, with the corrected sentence beside each.', example: 'आप कैसे हो? → आप कैसे हैं? Rule: आप takes हैं.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Listen once, write out ten lines, and check them against five common mistakes: the “you”, endings, ने, plural respect, mixed pairs.',
      'Fix three slips, not all of them. Write each corrected, and say the right form aloud five times.',
      'Ask your partner with an open question, “मेरी हिंदी में क्या ग़लतियाँ हैं?” Write down their words, thank them, and do not argue.',
      'Re-record the weakest minute with your fixes, compare the two takes, and keep both files.',
    ],
    words: [
      { term: 'सुधार (sudhār)', means: 'improvement, correction', say: 'su-dhaar' },
      { term: 'ग़लतियाँ (ġalatiyāṅ)', means: 'mistakes', say: 'gha-lu-ti-yaa(n)' },
      { term: 'अभ्यास (abhyās)', means: 'practice', say: 'ub-hyaas' },
      { term: 'सही (sahī)', means: 'correct, right', say: 'su-hee' },
      { term: 'आत्मविश्वास (ātmavishvās)', means: 'confidence', say: 'aat-muh-vish-vaas' },
      { term: 'सुनना (sunnā)', means: 'to listen', say: 'sun-naa' },
      { term: 'लिखना (likhnā)', means: 'to write', say: 'likh-naa' },
      { term: 'तुलना (tulnā)', means: 'comparison', say: 'tul-naa' },
    ],
    homework: {
      deed: 'Listen back, mark ten lines, fix three slips and re-record one minute',
      how: '1) Listen to your whole recording once without stopping. 2) Write out ten lines you said. 3) Check each against the five-point list and mark every slip. 4) Pick three slips, write each one corrected, and say each right form aloud five times. 5) Ask your partner for feedback with “मेरी हिंदी में क्या ग़लतियाँ हैं?” and write down their words. 6) Re-record your weakest minute and keep both files. Show the marked page and both recordings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hind302-16',
    title: 'Your project: finish it, show it and name it',
    minutes: 14,
    goals: [
      'Finish the one-page conversation card and save the files in order',
      'Name the project honestly on a résumé and in a portfolio',
      'Say what you did in thirty seconds, and choose what to learn next',
    ],
    steps: [
      {
        say: 'नमस्ते. This is the last lesson. Today you finish the project, decide how to show it, and say honestly what it proves. It is all yours to keep.',
        board: {
          title: 'HIND 302 · Your project: show it',
          lines: ['1  the one-page conversation card', '2  the recording, kept and named', '3  one honest résumé line', '4  a thirty-second answer for interviews'],
        },
      },
      {
        say: 'The card is one page. It shows what you did, and it is the part you can share with anyone, since it needs nobody’s voice.',
        board: {
          title: 'The one-page card',
          lines: ['Top: title, date, your partner’s initial', 'Middle: five lines you said, with meanings', 'Bottom: three rules you now keep', 'Corner: the new words you learned'],
        },
      },
      { say: 'Choose your five best lines: the opening, a question to an elder with आप, a respectful sentence, the hosting exchange, and the goodbye.' },
      { phrase: { text: 'मैंने यह बातचीत रिकॉर्ड की है', say: 'maiṅne yah bātchīt rikārḍ kī hai · main-neh yuh baat-cheet ri-kord kee hai', means: 'I have recorded this conversation' } },
      { say: 'Sharing the recording is a separate question. Your partner agreed to a recording for your study. If you want to share it, ask again, and ask clearly.' },
      { phrase: { text: 'क्या मैं इसे अपने दोस्तों को सुनाऊँ?', say: 'kyā maiṅ ise apne dostoṅ ko sunāūṅ? · kyaa main i-seh up-neh dos-ton ko su-naa-oon', means: 'May I let my friends hear it?' } },
      {
        check: {
          ask: 'Your partner agreed to the recording only for your study. You want to put it online. What do you do?',
          replies: ['Post it, with a note of thanks', 'Share the card, and keep the recording private unless they say yes', 'Send it to friends, but not online'],
          right: 1,
          why: 'Permission has a purpose. The card has no voice in it, so it is safe to show. For the recording, ask again and accept a no.',
        },
      },
      {
        say: 'Now the résumé. Employers like honesty, and a vague claim helps nobody. Say what you can do, in plain words, and what level you are at.',
        board: {
          title: 'On a résumé',
          lines: ['Languages: Hindi (conversational, still learning)', 'Better: “can host a visit, take a phone message”', 'Do not write “fluent” unless you are', 'Project: a recorded conversation, with my notes'],
        },
      },
      { say: 'A portfolio is a folder you can open in an interview. Put in the card, your transcript with the corrections, and the recording if you may share it.' },
      {
        check: {
          ask: 'You can hold a short Hindi conversation, with some mistakes. Which résumé line is honest and useful?',
          replies: ['Hindi: fluent', 'Hindi: native-level', 'Hindi: conversational, still learning; can host a short visit and take a phone message'],
          right: 2,
          why: 'It says the level and shows what you can do. “Fluent” and “native-level” claim more than you can prove in the first minute of an interview.',
        },
      },
      {
        say: 'In an interview you will be asked about it. Thirty seconds is enough: what you did, what you learned, and what comes next. Practise it aloud.',
        board: {
          title: 'A thirty-second answer',
          lines: ['I studied Hindi conversation and culture.', 'I recorded a talk with a neighbor.', 'I fixed three slips and recorded again.', 'Next I want to talk with a Hindi speaker weekly.'],
        },
      },
      { phrase: { text: 'मैं हिंदी सीख रहा हूँ', say: 'maiṅ hindī sīkh rahā hūṅ · main hin-dee seekh ru-haa hoon', means: 'I am learning Hindi' } },
      { phrase: { text: 'मुझे हिंदी में बात करना अच्छा लगता है', say: 'mujhe hindī meṅ bāt karnā acchā lagtā hai · mu-jheh hin-dee men baat kur-naa uch-chaa lug-taa hai', means: 'I like talking in Hindi' } },
      { speak: { text: 'मैं हिंदी सीख रहा हूँ', say: 'maiṅ hindī sīkh rahā hūṅ · main hin-dee seekh ru-haa hoon', means: 'I am learning Hindi' } },
      { speak: { text: 'मुझे हिंदी में बात करना अच्छा लगता है', say: 'mujhe hindī meṅ bāt karnā acchā lagtā hai · mu-jheh hin-dee men baat kur-naa uch-chaa lug-taa hai', means: 'I like talking in Hindi' } },
      { speak: { text: 'आप सबका बहुत-बहुत धन्यवाद', say: 'āp sabkā bahut-bahut dhanyavād · aap sub-kaa buh-hut buh-hut dhun-yuh-vaad', means: 'Thank you all very much' } },
      {
        say: 'And what next? Keep it small and regular. Ten minutes a day beats a day a month, and a weekly talk with a real speaker is worth more than a book.',
        board: {
          title: 'What to do next',
          lines: ['Ten minutes of Hindi every day', 'Films and songs, with subtitles', 'A weekly chat with a real speaker', 'One short news story (BBC Hindi)', 'Re-record this project in three months'],
        },
      },
      { say: 'Keep the originals. If a card is lost you can make another, but if a recording is lost you cannot. Back both up in a second place.' },
      { say: 'In three months record the same conversation again and compare. Progress is hard to feel from the inside. On two recordings you can hear it.' },
      { say: 'One last word. The manners are what a person remembers: the right “you”, a title, a gift at the door. Grammar matters, but it comes second.' },
      { say: 'Over at the posters, Imran will hang your card. Let us put the project on show, one choice at a time, the way you will do it in real life.' },
      {
        lab: {
          title: 'Putting the project on show',
          at: 2,
          intro: 'Come to the film posters. Imran has cleared a space on the wall for your card. Choose well, and it stays up.',
          steps: [
            {
              do: 'Pick the best middle line for your card',
              ask: 'Which line shows your skill best?',
              replies: ['“Hello,” in Hindi', '“आपका पसंदीदा त्योहार कौन सा है?”, asked with आप to an elder', 'Leave the middle blank'],
              right: 1,
              why: 'It shows a real question, the right “you” and a respectful tone. The first shows almost nothing, and a blank says nothing.',
            },
            {
              do: 'Open your thirty-second interview answer',
              ask: 'Which opening is best?',
              replies: ['I just did a project, it was fine', 'I am fluent in Hindi', 'I recorded a Hindi talk with a neighbor, fixed three slips and recorded it again'],
              right: 2,
              why: 'It names what you did and shows that you improved. “Fine” says nothing, and “fluent” claims too much.',
            },
            {
              do: 'Your partner agreed to the recording only for study',
              ask: 'How do you show your work?',
              replies: ['Post the recording publicly', 'Show the card, and keep the recording private', 'Send it to friends anyway'],
              right: 1,
              why: 'Permission has a purpose. The card is safe to show, and the recording stays private unless your partner says yes again.',
            },
            {
              do: 'Imran hangs your card on the wall',
              see: 'He says: “Anything finished is a poster. Anything shown is a film.” Your card hangs beside his, with the date and your name, and the project is yours to keep.',
            },
          ],
          record: 'Write your résumé line and the first sentence of your thirty-second answer.',
          after: 'The project is finished, honest and ready to show. You can be proud of that.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am learning Hindi, and I like talking in Hindi.', accept: [...dv('मैं हिंदी सीख रहा हूँ और मुझे हिंदी में बात करना अच्छा लगता है', 'मैं हिंदी सीख रही हूँ और मुझे हिंदी में बात करना अच्छा लगता है', 'मैं हिंदी सीख रहा हूँ, मुझे हिंदी में बात करना अच्छा लगता है', 'मैं हिंदी सीख रही हूँ, मुझे हिंदी में बात करना अच्छा लगता है'), ...rom('main|mai|mein', 'hindi', 'seekh|sikh', 'raha|rahi', 'hoon|hun|hu', 'aur', 'mujhe', 'hindi', 'mein|me', 'baat', 'karna', 'accha|acha', 'lagta', 'hai')], hint: 'main hindi seekh …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Thank you all very much.', accept: [...dv('आप सबका बहुत-बहुत धन्यवाद', 'आप सबका बहुत धन्यवाद', 'आप सबको बहुत-बहुत धन्यवाद', 'आप सबका बहुत-बहुत शुक्रिया'), ...rom(AAP, 'sabka|sabko', 'bahut-bahut|bahut bahut|bahut', 'dhanyavad|dhanyawad|shukriya'), ...rom(AAP, 'sabka|sabko', 'dhanyavad|dhanyawad|shukriya'), ...dv('आप सबका धन्यवाद', 'आप सबको धन्यवाद', 'आप सबका शुक्रिया')], hint: 'aap sabka bahut …' } },
      { listen: { text: 'मुझे हिंदी में बात करना अच्छा लगता है', ask: 'What does the speaker like?', replies: ['Talking in Hindi', 'Reading Hindi books', 'Watching Hindi films'], right: 0, why: 'बात करना is “to talk,” and अच्छा लगता है is “is liked.” लगता is masculine singular because it agrees with the whole phrase बात करना, whoever speaks.' } },
      { explain: { ask: 'In your own words: what did your project teach you about Hindi manners and about how you learn?', look: ['आप', 'respect', 'listen', 'mistakes', 'practice'], model: 'It showed me that the right “you,” a title and a polite request matter more than perfect grammar. Listening back, I found a few repeating slips and fixed them. Asking for the word and for feedback made the conversation better, and a second recording showed that I had improved.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The card is one page: title and date, five of your best lines with meanings, three rules you keep, and your new words.',
      'Record only with permission, and share only what was agreed. The card is safe to show; ask again before sharing the recording.',
      'Name the project honestly: “Hindi (conversational, still learning); can host a short visit.” Never claim fluency you do not have.',
      'Say it in thirty seconds, keep ten minutes of Hindi a day, talk with a real speaker weekly, and record again in three months.',
    ],
    words: [
      { term: 'रिज़्यूमे (rizyūme)', means: 'résumé', say: 'ri-zyoo-may' },
      { term: 'इंटरव्यू (inṭarvyū)', means: 'interview', say: 'in-tur-vyoo' },
      { term: 'पोर्टफ़ोलियो (pōrṭfōliyo)', means: 'portfolio', say: 'port-fo-li-o' },
      { term: 'अनुभव (anubhav)', means: 'experience', say: 'u-nu-bhuv' },
      { term: 'सच (sach)', means: 'truth', say: 'such' },
      { term: 'दिखाना (dikhānā)', means: 'to show', say: 'di-khaa-naa' },
      { term: 'दूसरों (dūsroṅ)', means: 'others', say: 'doos-ron' },
      { term: 'आगे (āge)', means: 'ahead, next', say: 'aa-geh' },
      { term: 'रोज़ (roz)', means: 'every day', say: 'roz' },
      { term: 'सब (sab)', means: 'everyone, all', say: 'sub' },
    ],
    homework: {
      deed: 'Finish the card, name your files, write a résumé line and a 30-second answer',
      how: '1) Make the one-page card: title, date, your partner’s initial, five lines you said with meanings, three rules you keep, and your new words. 2) Save the card, your corrected transcript and your recordings in one folder, named with dates. 3) Write one honest résumé line for Hindi, and the first sentence of your thirty-second answer. 4) Say the thirty-second answer aloud to someone. 5) Write one thing you will do in each of the next three months. Show the card and the folder.',
      link: 'https://www.bbc.com/hindi',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are talking to an older man at a bus stop whom you have never met. Which question fits?',
    replies: ['तू कहाँ जा रहा है?', 'तुम कहाँ जा रहे हो?', 'आप कहाँ जा रहे हैं?', 'तू कहाँ जा रहे हैं?'],
    right: 2,
    why: 'An older stranger gets आप with the plural verb: जा रहे हैं. तू and तुम would sound too familiar, and the last mixes endings.',
  },
  {
    ask: 'Which command goes with तू, speaking to a small child?',
    replies: ['बैठिए', 'बैठो', 'बैठना चाहिए', 'बैठ'],
    right: 3,
    why: 'तू takes the bare root: बैठ. बैठो is for तुम and बैठिए is for आप.',
  },
  {
    ask: 'A classmate your age arrives. Which question is correct with तुम?',
    replies: ['तुम कब आए?', 'तुम कब आया?', 'तुम कब आती हैं?', 'तुम कब आऊँगा?'],
    right: 0,
    why: 'तुम takes the आए ending in the past. आया is the तू form, आती हैं is आप, and आऊँगा is “I will come.”',
  },
  {
    ask: 'Which sentence respectfully says “My mother is coming”?',
    replies: ['मेरी माँ आ रही है', 'मेरा माँ आ रहा है', 'मेरे माँ आ रहे हैं', 'मेरी माँ आ रही हैं'],
    right: 3,
    why: 'माँ is feminine, so मेरी and आ रही, and respect puts the verb in the plural: हैं. The others use है or the wrong gender.',
  },
  {
    ask: 'A rickshaw driver is a little older than you. What is a warm, polite way to call him?',
    replies: ['भैया', 'बेटा', 'बेटी', 'दीदी'],
    right: 0,
    why: 'भैया is the usual warm word for a man slightly older than you. बेटा and बेटी are for a younger person, and दीदी is for a woman.',
  },
  {
    ask: 'Your mother’s sister is what in Hindi?',
    replies: ['बुआ', 'चाची', 'मामी', 'मौसी'],
    right: 3,
    why: 'Your mother’s sister is मौसी. बुआ is your father’s sister, and चाची and मामी are the wives of your father’s younger brother and your mother’s brother.',
  },
  {
    ask: 'You are at a friend’s home, and you are full. The host says “थोड़ी तो लीजिए!” What is the kind answer?',
    replies: ['मुझे यह पसंद नहीं', 'सच में, पेट भर गया है, खाना बहुत स्वादिष्ट था', 'मैंने कहा, नहीं चाहिए', 'ठीक है, सब दे दीजिए'],
    right: 1,
    why: 'Say you are full and praise the cook in the same breath. The first and third are sharp, and the last takes far more than you can eat.',
  },
  {
    ask: 'A friend says “ईद मुबारक!” to you. What is the usual answer?',
    replies: ['जी नहीं, धन्यवाद', 'आपको भी!', 'माफ़ कीजिए', 'जन्मदिन मुबारक'],
    right: 1,
    why: 'आपको भी, “to you too,” is the stock reply to a festival greeting. The others do not answer the wish.',
  },
  {
    ask: 'Which statement about Hindi and Urdu is true?',
    replies: ['They share almost no everyday words', 'Hindi and Urdu are the same in script and in formal words', 'They are close in everyday speech but differ in script and formal words', 'Urdu is a form of Hindi with no Persian or Arabic words in it'],
    right: 2,
    why: 'In everyday speech the two are very close. They part in script and in the formal vocabulary: Sanskrit-based for Hindi, Persian-Arabic for Urdu.',
  },
  {
    ask: 'Which sentence is natural Hinglish for “I will phone you tomorrow”?',
    replies: ['मैं कल तुम्हें फ़ोन करूँगा', 'मैं कल तुम्हें फ़ोन जाऊँगा', 'मैं कल तुम्हें फ़ोन बोलूँगा', 'मैं कल तुम्हें फ़ोन दूँगा'],
    right: 0,
    why: 'English nouns take करना: फ़ोन करूँगा. The other verbs do not make that meaning.',
  },
  {
    ask: 'A woman friend your age has just arrived. Which question asks when she came, using तुम?',
    replies: ['तुम कब आए?', 'तुम कब आया?', 'तुम कब आईं?', 'आप कब आए?'],
    right: 2,
    why: 'The verb matches the woman you speak to: आईं. आए is for a man, आया is the तू form, and आप is not the “you” the question asks for.',
  },
  {
    ask: 'A coworker your age says, “मुझे आप मत कहो, तुम कहो.” What should you do?',
    replies: ['Keep आप so nobody is offended', 'Switch to तू with him', 'Pretend you did not hear it', 'Switch to तुम with him from now on'],
    right: 3,
    why: 'He invited you to तुम, so use it and keep it. तू would be too familiar, and refusing the invitation can sound cold.',
  },
  {
    ask: 'Your boss should hear the news that the plan got cancelled. Which message suits a boss?',
    replies: ['यार, प्लान कैंसल हो गया, फ़ोन करना', 'सर, प्लान कैंसल हो गया है। मैं आपको फ़ोन करूँगा', 'तू सुन, प्लान कैंसल', 'प्लान कैंसल, देखना'],
    right: 1,
    why: 'सर, आप and the polite future keep respect, while the English nouns stay. The others are for a friend or are bare commands.',
  },
  {
    ask: 'Which sentence is correct for “Grandmother cooked the dal” (दाल is feminine)?',
    replies: ['दादी जी ने दाल बनाई है', 'दादी जी ने दाल बनाया है', 'दादी जी ने दाल बनाईं हैं', 'दादी जी ने दाल बनाए हैं'],
    right: 0,
    why: 'With ने the verb follows the thing, and दाल is feminine singular: बनाई. There is no plural for respect with ने.',
  },
  {
    ask: 'A friend’s mother invites you to Sunday lunch, but you have a class. Which reply is kindest?',
    replies: ['नहीं आऊँगा', 'जी हाँ, आऊँगा (and you do not go)', 'ठीक है, देखता हूँ', 'माफ़ कीजिए आंटी, उस दिन क्लास है। अगली बार ज़रूर आऊँगा'],
    right: 3,
    why: 'Apologize, give a short reason, and promise another time. A flat no is cold, and a yes you do not mean is worse.',
  },
  {
    ask: 'A caller asks whether his parcel will arrive tomorrow, but the sheet only says “delayed.” What is the honest reply?',
    replies: ['कल पक्का आ जाएगा', 'कल शाम तक उम्मीद है, पक्का पता चलते ही मैं आपको फ़ोन करूँगा', 'पता नहीं, आप ख़ुद देख लीजिए', 'आज ही आ जाएगा'],
    right: 1,
    why: 'Say what you expect, and promise only what you control: to call when you know. The others promise too much or give no help.',
  },
  {
    ask: 'Your manager gives a quick instruction, and you missed half of it. What is best?',
    replies: ['Say “जी जी” and guess', 'Ask a coworker later and say nothing', 'Say “माफ़ कीजिए, मैं समझा नहीं, एक बार फिर बताइए”', 'Do only the half you understood'],
    right: 2,
    why: 'Asking again, politely, costs less than a mistake. Guessing or doing half the job hides the problem until it is bigger.',
  },
  {
    ask: 'At a library desk, you are unsure how a visitor spells her surname. What do you do?',
    replies: ['Ask her to spell it, or to write it herself', 'Write your best guess', 'Shorten it to an initial', 'Copy a similar name from another form'],
    right: 0,
    why: 'A name is the visitor’s own. A guess puts a wrong spelling on her card, and a shortened name is not her name.',
  },
  {
    ask: 'You volunteer at a pantry. A mother asks what dose of a medicine her child should take. What do you do?',
    replies: ['Tell her what you read online', 'Tell her half a tablet', 'Say it is a medical question, and call a nurse or a trained interpreter', 'Answer slowly in Hindi so she understands you'],
    right: 2,
    why: 'A dose is a medical matter, and a learner must never guess it. A nurse or a trained interpreter is the right person.',
  },
  {
    ask: 'Before you record a conversation with a Hindi speaker for your project, what must you do?',
    replies: ['Record secretly, to keep it natural', 'Wait until the end, then ask', 'Record only if the speaker is a stranger', 'Ask permission, and say what the recording is for'],
    right: 3,
    why: 'Ask first and say the purpose. Recording in secret is unkind and, in many places, illegal, and a yes asked afterwards is not a yes.',
  },
];
