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
        say: 'A guest does not say “yes” at once. The first answer is a polite “no.” The host knows this, and insists. After the second or third time, you accept.',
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
            'होली — colours · होली की शुभकामनाएँ',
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
      { say: 'Now Aunty is waiting on the swing with a tray of tea and sweets. This is the real exam of this lesson. Remember: for second helpings, refuse once, then accept.' },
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
      'A host offers with आप क्या लेंगे? and insists with तो and ना: थोड़ी चाय तो लीजिए ना. A guest’s first no to extra food (नहीं-नहीं, रहने दीजिए) is polite.',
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
      { term: 'होली (holī)', means: 'Holi, the festival of colours', say: 'ho-lee' },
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
      { say: 'English verbs come in with करना or होना: फ़ोन करना, ऑर्डर करना, लेट होना, बोर हो जाना. The English word is a noun or adjective, and Hindi does the verb work.' },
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
];
