// HIND 101 — First Words & Devanagari. Professor Kavita Bhatnagar, the Garland
// Room in the Marigold Pavilion. The first Hindi class: the polite greetings,
// जी and the first sentence about oneself; the ten vowel letters and the line
// every word hangs from; the 33 consonants in their grid, the puff of air and
// the two kinds of t and d; and the vowel signs that turn क into का, कि, की…
// Romanization: a bar over a vowel is long (ā ī ū), ai is the a of "hat", ṅ is
// the nasal hum, ṭ ḍ are the curled-tongue t and d. A `say` line gives the
// romanization first and then a plain-letter respelling with no capitals (Hindi
// has little stress), a nasal vowel written (n). Everything is in the
// standard Hindi of the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind101-1',
    title: 'Namaste: greetings, “जी” and “मेरा नाम … है”',
    minutes: 13,
    goals: [
      'Greet people politely and answer “How are you?”',
      'Use जी to show respect, and say yes and no politely',
      'Say your name and ask someone else’s',
    ],
    steps: [
      {
        say: 'नमस्ते! I’m Professor Bhatnagar. Today you speak. The letters start next time, so each word comes with its sounds in plain letters.',
        board: {
          title: 'HIND 101 · Namaste',
          lines: [
            'Greet people: नमस्ते, आप कैसे हैं?',
            'Show respect with जी',
            'Say your name: मेरा नाम … है',
            'Today: sounds first. The letters start next lesson.',
          ],
        },
      },
      { say: 'Hindi is one of India’s official languages. It is spoken across the north and center of the country, and by families all over the world.' },
      {
        say: 'Here is how I spell sounds. A bar over a vowel means long. And Hindi has a nasal hum, written ṅ, that you make without closing it with your tongue.',
        board: {
          title: 'How I write the sounds',
          lines: [
            'a = short “uh” (about)      ā = “aa” (father)',
            'ī = “ee” (feet)      ū = “oo” (food)',
            'ai = the a in “hat”      au = the aw in “law”',
            'ṅ, (n) = a hum through the nose, tongue not touching',
            'ṭ ḍ = t and d with the tongue tip curled back',
          ],
        },
      },
      { say: 'Our first word: नमस्ते, namaste. Palms together, a small nod. It means roughly “I bow to you,” and it works for both hello and goodbye.' },
      { phrase: { text: 'नमस्ते', say: 'namaste · nuh-muh-steh', means: 'Hello; goodbye (respectful)' } },
      { speak: { text: 'नमस्ते', say: 'namaste · nuh-muh-steh', means: 'Hello; goodbye (respectful)' } },
      {
        say: 'Next, how are you. You ask आप कैसे हैं, and you answer मैं ठीक हूँ, धन्यवाद. Then you hand the question back, politely: और आप?',
        board: {
          title: 'How are you?',
          lines: [
            'आप कैसे हैं?   āp kaise haiṅ?',
            '= How are you?',
            'मैं ठीक हूँ, धन्यवाद।   maiṅ ṭhīk hūṅ, dhanyavād.',
            '= I am fine, thank you.',
            'और आप?   aur āp?   = And you?',
          ],
        },
      },
      { phrase: { text: 'आप कैसे हैं?', say: 'āp kaise haiṅ? · aap kai-seh hai(n)', means: 'How are you? (polite)' } },
      { phrase: { text: 'मैं ठीक हूँ, धन्यवाद।', say: 'maiṅ ṭhīk hūṅ, dhanyavād · mai(n) theek hoo(n), dhun-yuh-vaad', means: 'I am fine, thank you.' } },
      { say: 'The ठ in ठीक is a puffed t, so I write it “th.” Say it like the t in “top,” with a strong puff, not like “thin.” Lesson 3 explains it.' },
      { speak: { text: 'मैं ठीक हूँ, धन्यवाद।', say: 'maiṅ ṭhīk hūṅ, dhanyavād · mai(n) theek hoo(n), dhun-yuh-vaad', means: 'I am fine, thank you.' } },
      { say: 'Notice आप. It is the polite “you,” for elders, strangers and teachers. It takes हैं, the plural of “is,” even when it means one person.' },
      { say: 'To a woman you can also say आप कैसी हैं. The ending changes with gender. Hindi does that a lot, and HIND 102 explains it.' },
      {
        check: {
          ask: 'You are leaving, and someone older says “नमस्ते” to you. What fits best?',
          replies: [
            'Say nothing; it only means hello',
            'Say नमस्ते back; it also means goodbye',
            'Say मेरा नाम … है, because it is a question',
          ],
          right: 1,
          why: 'Namaste works at both ends of a meeting, so you answer it with the same word.',
        },
      },
      {
        say: 'Now जी, the smallest word and one of the most useful. Put it after a name or a title to show respect. It also makes yes and no polite.',
        board: {
          title: 'जी (jī): the word of respect',
          lines: [
            'मीना जी, नमस्ते!   — after a name, like “Ms.”',
            'जी हाँ   jī hāṅ   — yes (polite)',
            'जी नहीं   jī nahīṅ   — no (polite)',
            'जी?   jī?   — “Yes?” or “Pardon?”',
            'Never on your own name',
          ],
        },
      },
      { phrase: { text: 'जी हाँ', say: 'jī hāṅ · jee haa(n)', means: 'Yes (polite)' } },
      { phrase: { text: 'जी नहीं', say: 'jī nahīṅ · jee nuh-hee(n)', means: 'No (polite)' } },
      { speak: { text: 'जी हाँ', say: 'jī hāṅ · jee haa(n)', means: 'Yes (polite)' } },
      { say: 'You never put जी on your own name. It honors someone else, so it belongs only on other people’s names.' },
      {
        check: {
          ask: 'You introduce yourself. Which sentence would sound wrong to a Hindi speaker?',
          replies: [
            'मेरा नाम अनु है।',
            'मेरा नाम अनु जी है।',
            'नमस्ते, आप कैसे हैं?',
            'जी हाँ, धन्यवाद।',
          ],
          right: 1,
          why: 'जी honors the person you are talking to or about. You do not honor yourself, so मेरा नाम अनु जी है is wrong.',
        },
      },
      { listen: { text: 'जी नहीं', ask: 'What did she say?', replies: ['No, politely', 'Yes, politely', 'Thank you'], right: 0, why: 'जी नहीं is a polite no. The yes is जी हाँ, and thanks is धन्यवाद.' } },
      // the lab: Raju at the chai stall
      {
        lab: {
          title: 'Hello at the chai stall',
          at: 2,
          intro: 'Come over to the chai stall. Raju greets everyone who stops. Answer him the way you would answer a stranger.',
          steps: [
            { do: 'Walk up to the stall', see: 'Raju looks up from the kettle, palms together: “नमस्ते जी!” He puts जी after his greeting because you are a customer and he is being polite.' },
            {
              do: 'Greet him back',
              ask: 'What do you say?',
              replies: ['नमस्ते', 'जी नहीं', 'धन्यवाद'],
              right: 0,
              why: 'Namaste answers namaste. जी नहीं is a polite no, and धन्यवाद is thanks.',
            },
            {
              do: 'He asks how you are',
              ask: 'Raju says “आप कैसे हैं?” What does he want to know?',
              replies: ['How you are', 'What your name is', 'How much tea you want'],
              right: 0,
              why: 'आप कैसे हैं is “How are you?” Your name is आपका नाम क्या है, which comes up in a moment.',
            },
            {
              do: 'Answer him',
              ask: 'Which reply says “I am fine, thank you”?',
              replies: ['मैं ठीक हूँ, धन्यवाद', 'मेरा नाम ठीक है', 'जी नहीं, धन्यवाद'],
              right: 0,
              why: 'मैं ठीक हूँ is “I am fine.” मेरा नाम ठीक है would mean “my name is fine,” and the third says no thanks.',
            },
            { do: 'Tell him your name', see: 'Raju asks, “आपका नाम क्या है?” You answer, “मेरा नाम … है.” He nods: “आपसे मिलकर खुशी हुई! गरम चाय?” A clay cup is already steaming in front of you.' },
          ],
          record: 'In your own words: which words in that conversation showed respect?',
          after: 'That was a whole conversation, in Hindi, on day one. It was all respect: जी, आप and a nod.',
        },
      },
      {
        say: 'Now your name. Say it like this: मेरा नाम, then your name, then है. Ask it like this: आपका नाम क्या है?',
        board: {
          title: 'My name is …',
          lines: [
            'मेरा नाम अनु है।',
            'merā nām Anu hai.',
            'word for word: my name Anu is',
            'आपका नाम क्या है?   āpkā nām kyā hai?',
            'word for word: your name what is?',
          ],
        },
      },
      { say: 'Hindi puts the verb last. Word for word it is “my name Anu is.” The little word है means “is,” and it closes the sentence.' },
      { phrase: { text: 'मेरा नाम अनु है।', say: 'merā nām Anu hai · meh-raa naam uh-nu hai', means: 'My name is Anu.' } },
      { speak: { text: 'मेरा नाम अनु है।', say: 'merā nām Anu hai · meh-raa naam uh-nu hai', means: 'My name is Anu.' } },
      { phrase: { text: 'आपका नाम क्या है?', say: 'āpkā nām kyā hai? · aap-kaa naam kyaa hai', means: 'What is your name?' } },
      { say: 'One detail you will use all the time: मेरा agrees with नाम, not with you. A woman says मेरा नाम too. HIND 102 shows why.' },
      { phrase: { text: 'आपसे मिलकर खुशी हुई।', say: 'āpse milkar khushī huī · aap-seh mil-kar khoo-shee hoo-ee', means: 'Nice to meet you.' } },
      { phrase: { text: 'फिर मिलेंगे।', say: 'phir milenge · fir mi-len-geh', means: 'See you again.' } },
      {
        check: {
          ask: 'How does Hindi order the words in “My name is Anu”?',
          replies: [
            'merā nām hai Anu',
            'merā nām Anu hai',
            'Anu merā hai nām',
          ],
          right: 1,
          why: 'The verb comes last: merā nām Anu hai, “my name Anu is.” Hindi sentences usually end with the verb.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): My name is Ravi.', accept: ['मेरा नाम रवि है', 'mera naam ravi hai', 'mera nam ravi hai', 'merā nām ravi hai'], hint: 'mera naam … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Thank you.', accept: ['धन्यवाद', 'dhanyavad', 'dhanyavaad', 'dhanyawad', 'dhanyvad', 'शुक्रिया', 'shukriya', 'shukriyaa'], hint: 'dhanya…' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How are you? (polite)', accept: ['आप कैसे हैं', 'आप कैसी हैं', 'aap kaise hain', 'ap kaise hain', 'aap kaise hai', 'aap kaisi hain', 'aap kaisee hain', 'aap kese hain', 'āp kaise haiṅ'], hint: 'aap kaise …' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the greeting, the reply and the name sentence in romanization, and when you would use each one.',
          example: 'namaste — hello or goodbye; āp kaise haiṅ? — to an elder or a stranger; maiṅ ṭhīk hūṅ — my answer; merā nām … hai — when I meet someone',
        },
      },
      { say: 'Well done. Today you have the sounds and the manners, and those are the hard part. Next lesson you meet the letters themselves.' },
    ],
    recap: [
      'नमस्ते is hello and goodbye. आप कैसे हैं? asks how you are, and मैं ठीक हूँ, धन्यवाद answers it.',
      'आप is the polite “you.” It takes हैं, even for one person.',
      'जी shows respect after another person’s name, and makes yes and no polite. Never use it on your own name.',
      'मेरा नाम … है means “my name is …” and आपका नाम क्या है? asks the name. The verb comes last.',
    ],
    words: [
      { term: 'नमस्ते (namaste)', means: 'hello; goodbye (respectful)', say: 'nuh-muh-steh' },
      { term: 'आप कैसे हैं? (āp kaise haiṅ?)', means: 'how are you? (polite)', say: 'aap kai-seh hai(n)' },
      { term: 'मैं ठीक हूँ (maiṅ ṭhīk hūṅ)', means: 'I am fine', say: 'mai(n) theek hoo(n)' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-yuh-vaad' },
      { term: 'और आप? (aur āp?)', means: 'and you?', say: 'or aap' },
      { term: 'आप (āp)', means: 'you (polite)', say: 'aap' },
      { term: 'जी (jī)', means: 'a word of respect; “yes?” “pardon?”', say: 'jee' },
      { term: 'जी हाँ / जी नहीं (jī hāṅ / jī nahīṅ)', means: 'yes / no (polite)', say: 'jee haa(n) / jee nuh-hee(n)' },
      { term: 'मेरा नाम … है (merā nām … hai)', means: 'my name is …', say: 'meh-raa naam … hai' },
      { term: 'आपका नाम क्या है? (āpkā nām kyā hai?)', means: 'what is your name?', say: 'aap-kaa naam kyaa hai' },
      { term: 'आपसे मिलकर खुशी हुई (āpse milkar khushī huī)', means: 'nice to meet you', say: 'aap-seh mil-kar khoo-shee hoo-ee' },
      { term: 'फिर मिलेंगे (phir milenge)', means: 'see you again', say: 'fir mi-len-geh' },
    ],
    homework: {
      deed: 'Say the whole “Namaste” conversation aloud, three times',
      how: 'Say it start to finish: नमस्ते, आप कैसे हैं?, मैं ठीक हूँ धन्यवाद, और आप?, मेरा नाम … है, आपसे मिलकर खुशी हुई. Do it with a real person if you can: a friend, or a Hindi speaker you know. Otherwise record yourself and listen back.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind101-2',
    title: 'Devanagari vowels, and the line every word hangs from',
    minutes: 13,
    goals: [
      'Read the ten vowel letters and say each one cleanly',
      'Tell the short vowels from the long ones',
      'Write letters hanging from the line',
    ],
    steps: [
      {
        say: 'Now the letters. Devanagari is the script of Hindi, and also of Marathi, Nepali and Sanskrit. Learn it once and you can sound out all of them.',
        board: {
          title: 'Devanagari, the script',
          lines: [
            'The script of Hindi, Marathi, Nepali, Sanskrit',
            'Written left to right',
            'No capital letters',
            'A letter makes the same sound, nearly always',
            'Today: the vowels, and the line',
          ],
        },
      },
      { say: 'It runs left to right, like English, and it has no capital letters. Better still, it is written almost exactly as it sounds.' },
      {
        say: 'The vowels first. Hindi has ten you will use all the time. Here are the first five.',
        board: {
          title: 'The vowels, part one',
          lines: [
            'अ   a    — short “uh”, as in about',
            'आ   ā    — “aa”, as in father',
            'इ   i    — short “i”, as in bit',
            'ई   ī    — long “ee”, as in feet',
            'उ   u    — short “u”, as in put',
          ],
        },
      },
      { say: 'They come in short and long pairs: अ and आ, इ and ई, उ and ऊ. The long one is held about twice as long, and in Hindi that can change a word.' },
      {
        say: 'Now the rest. Say ए and ओ as pure vowels, with no glide at the end: not “ay-ee” and not “oh-oo”.',
        board: {
          title: 'The vowels, part two',
          lines: [
            'ऊ   ū    — long “oo”, as in food',
            'ए   e    — “eh”, pure, as in Spanish: no glide',
            'ऐ   ai   — the a of “hat”',
            'ओ   o    — “oh”, pure: no glide into w',
            'औ   au   — “aw”, as in law',
          ],
        },
      },
      { phrase: { text: 'अ आ इ ई उ ऊ', say: 'a ā i ī u ū · uh, aa, i, ee, u, oo', means: 'six vowels: three short and long pairs' } },
      { phrase: { text: 'ए ऐ ओ औ', say: 'e ai o au · eh, hat-a, oh, aw', means: 'four more vowels' } },
      { speak: { text: 'अ आ इ ई उ ऊ', say: 'a ā i ī u ū · uh, aa, i, ee, u, oo', means: 'six vowels' } },
      { speak: { text: 'ए ऐ ओ औ', say: 'e ai o au · eh, hat-a, oh, aw', means: 'four more vowels' } },
      {
        check: {
          ask: 'Which letter is the long “ee” of the English word “feet”?',
          replies: ['इ', 'ई', 'ए', 'ऐ'],
          right: 1,
          why: 'ई is the long ī, held twice as long as इ. ए is a pure “eh,” and ऐ is the a of “hat.”',
        },
      },
      { say: 'Some are built from others. आ is अ with a bar. ओ and औ are आ with marks on top, and ऐ is ए with an extra mark. Lesson 4 shows those marks.' },
      {
        say: 'Now the thing that makes Devanagari look like Devanagari. Every word hangs from a line along the top, like washing on a rope.',
        board: {
          title: 'The line every word hangs from',
          lines: [
            'The line is called शिरोरेखा (shirorekhā)',
            'Write the letters of a word first',
            'Then draw the line across them, last',
            'A space ends the word, so each word is one block',
            'No line, no Devanagari',
          ],
        },
      },
      { say: 'In print the line joins the letters into one block, and a gap shows where the next word starts. That is how you see words at a glance.' },
      {
        say: 'You can read two real words already, with only vowels. आओ means “come,” to a friend. आइए means “please come in,” and Meenu says it at the door.',
        board: {
          title: 'Two words from vowels alone',
          lines: [
            'आओ   āo   — come! (to a friend)',
            'आइए   āiye   — please come in (polite)',
            'आओ = आ + ओ',
            'आइए = आ + इ + ए',
            'In āiye you hear a y between i and e; it is not written',
          ],
        },
      },
      { phrase: { text: 'आइए', say: 'āiye · aa-ee-yeh', means: 'Please come in (polite)' } },
      { phrase: { text: 'आओ', say: 'āo · aa-oh', means: 'Come! (to a friend)' } },
      { speak: { text: 'आइए', say: 'āiye · aa-ee-yeh', means: 'Please come in (polite)' } },
      { say: 'A writing tip. My grandmother had me say each letter as I traced it in the flour. The hand and the mouth learn together. Try it at the slates.' },
      {
        lab: {
          title: 'Rice-flour letters at the slates',
          at: 1,
          intro: 'Come over to the writing slates. Meenu has smoothed the rice flour. Trace with your finger, and she will check you.',
          steps: [
            { do: 'Trace आ in the flour', see: 'Meenu nods: “बहुत अच्छा!” The letter has two parts: the body of अ on the left, and a tall bar on the right that reaches the line.' },
            {
              do: 'Meenu adds a bar to a letter',
              ask: 'She puts a bar to the right of अ. Which letter is it now?',
              replies: ['आ', 'इ', 'ए'],
              right: 0,
              why: 'अ plus a bar is आ, the long “aa”. इ and ए are separate letters with shapes of their own.',
            },
            { do: 'Draw the line across the top', see: 'You pull one stroke across the top of आइए. Meenu says, “Last! Always last.” The line ties three letters into one word.' },
            {
              do: 'Meenu writes a word for you to read',
              ask: 'She writes आओ. How do you read it?',
              replies: ['āo, “come”', 'āī, “(she) came”', 'ao, “then”'],
              right: 0,
              why: 'आ then ओ: ā + o, āo. A word ending in ई would be āī, a different word.',
            },
            { do: 'Say each letter as you trace it', see: 'Hand and mouth learn together. After a few rounds Meenu smiles: your आ is as tall and steady as hers.' },
          ],
          record: 'In your own words: how do you tell आ from अ in writing?',
          after: 'Letters are learned with the hand as well as the eye. Keep paper by you and write them every day.',
        },
      },
      { say: 'One more mark: the dot in अं hums a vowel through the nose, as in the word मैं. We read nasal marks properly in HIND 102.' },
      {
        check: {
          ask: 'Which of these pairs is a short vowel and its long partner?',
          replies: ['अ and आ', 'आ and ए', 'इ and ओ', 'उ and ऐ'],
          right: 0,
          why: 'अ is short and आ is long. The other pairs are not partners: ए, ओ and ऐ are separate vowels.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Come! (to a friend)', accept: ['आओ', 'aao', 'ao', 'āo'], hint: 'aa-oh' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please come in. (polite)', accept: ['आइए', 'aiye', 'aaiye', 'aayiye', 'āiye'], hint: 'aa-ee-…' } },
      { listen: { text: 'आइए', ask: 'What is she saying to you?', replies: ['Please come in', 'Goodbye', 'Thank you'], right: 0, why: 'आइए is the polite invitation: please come in. आओ is the same to a friend.' } },
      {
        check: {
          ask: 'When do you draw the line across the top of a word?',
          replies: [
            'Before the first letter',
            'After the letters of the word are written',
            'Only on vowels',
            'Never; only print has it',
          ],
          right: 1,
          why: 'Write the letters first and draw the line last, across the whole word. Handwriting has it too, not only print.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the ten vowels with their romanization, and beside each an English word with the same sound.',
          example: 'अ a — about; आ ā — father; इ i — bit; ई ī — feet; उ u — put; ऊ ū — food; ए e — Spanish “e”; ऐ ai — hat; ओ o — no; औ au — law',
        },
      },
      { say: 'Good. You know the vowels, you know the line, and you can read āo and āiye. Next, the consonants: thirty-three letters, in a grid.' },
    ],
    recap: [
      'Devanagari is written left to right, has no capitals and is nearly always read as it is written.',
      'The ten vowels: अ आ, इ ई, उ ऊ come in short and long pairs, and ए ऐ ओ औ stand alone.',
      'ए and ओ are pure sounds with no glide, and ऐ is the a of “hat.”',
      'Every word hangs from a line, the शिरोरेखा, drawn last across all its letters.',
    ],
    words: [
      { term: 'अ आ (a, ā)', means: 'short a; long ā', say: 'uh, aa' },
      { term: 'इ ई (i, ī)', means: 'short i; long ī', say: 'i, ee' },
      { term: 'उ ऊ (u, ū)', means: 'short u; long ū', say: 'u, oo' },
      { term: 'ए ऐ (e, ai)', means: 'the vowels e and ai', say: 'eh, hat-a' },
      { term: 'ओ औ (o, au)', means: 'the vowels o and au', say: 'oh, aw' },
      { term: 'स्वर (svar)', means: 'a vowel', say: 'swur' },
      { term: 'व्यंजन (vyañjan)', means: 'a consonant', say: 'vyun-jun' },
      { term: 'वर्णमाला (varṇamālā)', means: 'the alphabet; “garland of letters”', say: 'vur-nuh-maa-laa' },
      { term: 'शिरोरेखा (shirorekhā)', means: 'the line a word hangs from', say: 'shi-roh-reh-khaa' },
      { term: 'आइए (āiye)', means: 'please come in (polite)', say: 'aa-ee-yeh' },
      { term: 'आओ (āo)', means: 'come! (to a friend)', say: 'aa-oh' },
    ],
    homework: {
      deed: 'Write the ten Devanagari vowels three times each, with the line',
      how: 'On paper, write अ आ इ ई उ ऊ ए ऐ ओ औ, ten letters, three rows. Say each one aloud as you write. Then write आओ and आइए and draw the line over each word last. Check them against the boards in your notebook.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind101-3',
    title: 'The consonant grid: क ख ग घ and the two kinds of t and d',
    minutes: 14,
    goals: [
      'Read the consonant grid and see its pattern',
      'Hear and say the puffed (aspirated) sounds',
      'Tell the teeth sounds त द from the curled-tongue sounds ट ड',
    ],
    steps: [
      {
        say: 'Now the consonants. They are not a jumble. They sit in a grid, five rows by five, running from the back of the mouth to the lips.',
        board: {
          title: 'The grid: varṇamālā',
          lines: [
            'क  ख  ग  घ  ङ   from the throat',
            'च  छ  ज  झ  ञ   from the palate',
            'ट  ठ  ड  ढ  ण   tongue curled back',
            'त  थ  द  ध  न   tongue on the teeth',
            'प  फ  ब  भ  म   from the lips',
          ],
        },
      },
      { say: 'Say क, च, ट, त, प in order and feel the sound move forward, from the throat to the lips. People set that order down over two thousand years ago.' },
      {
        say: 'Every row repeats one pattern, in five columns. Learn the pattern in the first row, and you have learned all five.',
        board: {
          title: 'Five columns, one pattern',
          lines: [
            'column 1:  क  k    — plain',
            'column 2:  ख  kh   — k plus a puff of air',
            'column 3:  ग  g    — voiced, plain',
            'column 4:  घ  gh   — g plus a breath of air',
            'column 5:  ङ  ṅ    — nasal (rare on its own)',
          ],
        },
      },
      { phrase: { text: 'क ख ग घ', say: 'ka kha ga gha · kuh khuh guh ghuh', means: 'the first four letters of the grid' } },
      { say: 'Classroom charts in India chant this row: क से कमल, ख से खरगोश, ग से गमला, घ से घर. “Ka, as in lotus,” and so on. Charts differ a little.' },
      { say: 'Aspirated just means with a puff of air after it. English does this without telling you. Hold a hand to your lips: “kite” puffs, “sky” barely does.' },
      { say: 'The k at the start of English “kite” is like ख, with the puff. The k in “sky” is like क, with none. Hindi makes that difference matter.' },
      {
        lab: {
          title: 'The tissue test',
          at: 0,
          intro: 'Come to the demonstration table. I have a strip of tissue. Hold it just in front of your lips. It will show you what a puff of air is.',
          steps: [
            { do: 'Say “kite” with the tissue in front', see: 'The tissue jumps away from your lips. That jump is the puff, called aspiration. English starts k, p and t this way.' },
            { do: 'Now say “sky”', see: 'The tissue barely moves. It is the same k, with no puff. That is the Hindi क.' },
            {
              do: 'Say ख, then क',
              ask: 'Which of the two makes the tissue jump?',
              replies: ['ख', 'क'],
              right: 0,
              why: 'ख is क with a puff, so it should jump like the k in “kite.” क is quiet, like the k in “sky.”',
            },
            {
              do: 'Fingertips on your throat; say ग',
              ask: 'Do you feel a buzz for ग?',
              replies: ['Yes, the voice is on', 'No, it is silent'],
              right: 0,
              why: 'ग is voiced: your vocal cords buzz. क and ख are not. That is the difference between columns 1–2 and 3–4.',
            },
            { do: 'Say घ, the breathy g', see: 'It buzzes and breathes at once: a g with a rush of air behind it. Say it as one sound, “g-hah,” and not as two.' },
          ],
          record: 'In your own words: what is a puff of air, and which Hindi letters carry it?',
          after: 'Now you can hear what English hides. Try it on प and फ, and त and थ, in the rest of the grid.',
        },
      },
      { speak: { text: 'क ख ग घ', say: 'ka kha ga gha · kuh khuh guh ghuh', means: 'the first row, with puffs on ख and घ' } },
      {
        say: 'Four more letters, then s, sh and h: य र ल व, then श ष स, and ह. With the grid, that is all thirty-three consonants.',
        board: {
          title: 'The rest of the consonants',
          lines: [
            'य  ya     र  ra     ल  la     व  va (between v and w)',
            'श  sha    ष  sha    स  sa',
            'ह  ha',
            'ङ ञ  almost never stand alone',
            'ण  a curled n, mostly in Sanskrit words',
          ],
        },
      },
      {
        say: 'Every consonant has a short a built in. So क is ka, म is ma and ल is la. Write them side by side and you read kamal, “lotus.”',
        board: {
          title: 'The built-in a',
          lines: [
            'क = ka      म = ma      ल = la',
            'कमल   kamal   — lotus',
            'घर   ghar   — house',
            'फल   phal   — fruit',
            'नमक   namak   — salt',
          ],
        },
      },
      { say: 'But the last a of a word is dropped. कमल is “ka-mal,” not “ka-ma-la.” That is almost always true, and it makes you sound like you know the language.' },
      { phrase: { text: 'कमल', say: 'kamal · kuh-mul', means: 'lotus' } },
      { phrase: { text: 'नमक', say: 'namak · nuh-muk', means: 'salt' } },
      { phrase: { text: 'घर', say: 'ghar · ghur', means: 'house; home' } },
      { speak: { text: 'कमल', say: 'kamal · kuh-mul', means: 'lotus' } },
      { speak: { text: 'फल', say: 'phal · phul, with a puff', means: 'fruit' } },
      {
        say: 'Hindi has two kinds of t and two of d. For त and द, put the tongue tip on your upper teeth. For ट and ड, curl it back and tap the roof of your mouth.',
        board: {
          title: 'Teeth versus curl',
          lines: [
            'त थ द ध न   tongue tip on the back of the top teeth',
            'ट ठ ड ढ ण   tongue tip curled back on the roof',
            'तन  tan — body         टन  ṭan — a ton',
            'दर  dar — rate         डर  ḍar — fear',
            'English t and d sound like ट and ड to Hindi ears',
          ],
        },
      },
      { say: 'English t and d sit in between, but a Hindi speaker hears them as ट and ड. So borrowed words use them: टिकट, टमाटर, डॉक्टर. You will read these soon.' },
      { phrase: { text: 'तन', say: 'tan · tun, tongue on the teeth', means: 'body' } },
      { phrase: { text: 'टन', say: 'ṭan · tun, tongue curled back', means: 'a ton (the weight)' } },
      { speak: { text: 'डर', say: 'ḍar · dur, tongue curled back', means: 'fear' } },
      {
        check: {
          ask: 'Where does the tongue tip go to say ट?',
          replies: ['Behind the lower teeth', 'Against the back of the upper teeth', 'Curled back toward the roof of the mouth'],
          right: 2,
          why: 'ट is retroflex: the tip curls back. For त it sits on the upper teeth. English t is in between, which is why it sounds like ट to Hindi ears.',
        },
      },
      {
        check: {
          ask: 'Which pair of letters differs only by a puff of air?',
          replies: ['प and फ', 'प and ब', 'प and म'],
          right: 0,
          why: 'फ is प with a puff. प and ब differ by voice, since ब buzzes. म is the nasal of that row.',
        },
      },
      {
        check: {
          ask: 'How do you read the word नमक, “salt”?',
          replies: ['na-ma-ka, with all three a’s', 'na-mak, the last a dropped', 'nam-ak, the first a dropped'],
          right: 1,
          why: 'न-म-क is na-ma-k: each consonant has its a, but the one at the end of the word is silent. So namak.',
        },
      },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): house', accept: ['घर', 'ghar'], hint: 'gh… (the breathy g)' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): salt', accept: ['नमक', 'namak'], hint: 'na-… (ma, then k)' } },
      { listen: { text: 'कमल', ask: 'Which word did you hear?', replies: ['lotus', 'salt', 'house'], right: 0, why: 'कमल is kamal, the lotus. It is the word on Meenu’s chart for the letter क: क से कमल.' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Draw the five-by-five grid from memory, with romanization under each letter, and circle every letter with a puff.',
          example: 'Row 1: क ख ग घ ङ — ka kha ga gha ṅa. Puffed letters: ख घ छ झ ठ ढ थ ध फ भ',
        },
      },
      { say: 'That is the whole garland of consonants. Next time you add the vowel signs and begin to read real words.' },
    ],
    recap: [
      'The 25 stop consonants sit in a five-by-five grid, from throat to lips. Each row has the same five columns.',
      'Column 2 and column 4 carry a puff of air. Aspirated letters are said with a puff, and English hides this difference.',
      'त द are made with the tongue on the teeth, and ट ड with it curled back. Hindi hears English t and d as ट and ड.',
      'Each consonant carries a short a, and the last a of a word is dropped: कमल is kamal.',
    ],
    words: [
      { term: 'क ख ग घ (ka kha ga gha)', means: 'the first row of the grid', say: 'kuh khuh guh ghuh' },
      { term: 'ट ठ ड ढ (ṭa ṭha ḍa ḍha)', means: 'the curled-tongue row', say: 'tuh thuh duh dhuh, tongue curled' },
      { term: 'त थ द ध (ta tha da dha)', means: 'the teeth row', say: 'tuh thuh duh dhuh, on the teeth' },
      { term: 'कमल (kamal)', means: 'lotus', say: 'kuh-mul' },
      { term: 'नमक (namak)', means: 'salt', say: 'nuh-muk' },
      { term: 'घर (ghar)', means: 'house; home', say: 'ghur' },
      { term: 'फल (phal)', means: 'fruit', say: 'phul' },
      { term: 'तन (tan)', means: 'body', say: 'tun, tongue on the teeth' },
      { term: 'टन (ṭan)', means: 'a ton', say: 'tun, tongue curled back' },
      { term: 'दर (dar)', means: 'rate', say: 'dur, tongue on the teeth' },
      { term: 'डर (ḍar)', means: 'fear', say: 'dur, tongue curled back' },
    ],
    homework: {
      deed: 'Copy the consonant grid and say every letter aloud',
      how: 'Copy the 33 consonants from the boards, row by row, drawing the line last on each. Say them aloud. Hold a strip of tissue before your lips to feel the puff on ख छ ठ थ फ. Then read कमल, नमक, घर and फल aloud, dropping the last a.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind101-4',
    title: 'Vowel signs: turning क into का, कि, की, कु, के, को',
    minutes: 14,
    goals: [
      'Attach the vowel signs ा ि ी ु ू े ै ो ौ to any consonant',
      'Read ि correctly, though it is written first',
      'Read short everyday words with signs',
    ],
    steps: [
      {
        say: 'Last piece of the script. You know the vowels as letters. Inside a word they shrink to signs that attach to the consonant: क plus ा makes का, “kaa.”',
        board: {
          title: 'Vowel signs, the first five',
          lines: [
            'क + ा = का    kā',
            'क + ि = कि    ki',
            'क + ी = की    kī',
            'क + ु = कु    ku',
            'क + ू = कू    kū',
          ],
        },
      },
      {
        say: 'Four more signs. And remember the plain letter: क with no sign is ka, because the built-in a is the sign that is not written.',
        board: {
          title: 'Four more, and the plain letter',
          lines: [
            'क + े = के    ke',
            'क + ै = कै    kai',
            'क + ो = को    ko',
            'क + ौ = कौ    kau',
            'क (no sign) = क    ka',
          ],
        },
      },
      {
        say: 'The signs sit in different places. ा and ी come after, ु and ू hang below, े and ै ride above, and ो and ौ take a bar and a mark above.',
        board: {
          title: 'Where the signs go',
          lines: [
            'after:  ा  ी',
            'before:  ि  (the odd one)',
            'below:  ु  ू',
            'above:  े  ै',
            'bar and above:  ो  ौ',
          ],
        },
      },
      { say: 'The odd one is ि. It is written before the consonant, on the left, but read after it. So कि is “ki,” and किताब is “ki-taab.”' },
      { say: 'Short and long matter, and the sign shows which: ि is short and ी is long, ु is short and ू is long. You will hear it in दूध, “milk,” and in नहीं.' },
      { say: 'Nothing here is a new sound. A sign is a vowel you already know, now attached to a consonant. You are only learning where it sits.' },
      { phrase: { text: 'का की के', say: 'kā kī ke · kaa, kee, keh', means: 'of (masculine, feminine, masculine plural)' } },
      { say: 'Look at those three: का, की, के. Together they are the word “of,” and they change with the thing owned. They come back in HIND 102.' },
      {
        say: 'Time to read. Sound each consonant, add its sign, and join them. नाम is na plus ā, then ma: nām. Try the rest on the board.',
        board: {
          title: 'Read these',
          lines: [
            'नाम   nām   — name',
            'पानी   pānī   — water',
            'दूध   dūdh   — milk',
            'चाय   chāy   — tea',
            'रोटी   roṭī   — flatbread',
          ],
        },
      },
      { say: 'Read by syllables: a consonant with its sign is one beat. किताब is ki-taab, पानी is paa-nee, चाय is chaa-y. Say the beats evenly.' },
      { phrase: { text: 'पानी', say: 'pānī · paa-nee', means: 'water' } },
      { phrase: { text: 'दूध', say: 'dūdh · doodh, ending in a breathy dh', means: 'milk' } },
      { phrase: { text: 'चाय', say: 'chāy · chaa-y', means: 'tea' } },
      { speak: { text: 'चाय', say: 'chāy · chaa-y', means: 'tea' } },
      { speak: { text: 'पानी', say: 'pānī · paa-nee', means: 'water' } },
      { say: 'One special case: र looks different with ु and ू. It is रु and रू. You will see रुपये, “rupees,” on every price sign in India.' },
      {
        say: 'One sign can change a word. कम is “less” and काम is “work.” दाल is lentils, with the tongue on the teeth. डाल is a branch, with it curled back.',
        board: {
          title: 'Look-alikes, and day and night',
          lines: [
            'दाल  dāl — lentils      डाल  ḍāl — a branch',
            'फल  phal — fruit      फूल  phūl — flower',
            'कम  kam — less      काम  kām — work',
            'दिन  din — day      रात  rāt — night  (two more words)',
            'A sign, or a curl, can change the word',
          ],
        },
      },
      { speak: { text: 'काम', say: 'kām · kaam', means: 'work' } },
      {
        lab: {
          title: 'Read the chai stall’s menu board',
          at: 2,
          intro: 'Come over to the chai stall. Raju has chalked his board. Read each word the way you just learned.',
          steps: [
            { do: 'Look at the board', see: 'Four words stand in white chalk with the line over each: चाय, दूध, पानी, रोटी. Raju grins: “पढ़िए!” (“Read!”).' },
            {
              do: 'Raju points to the first word',
              ask: 'It is चाय. What is it?',
              replies: ['Tea', 'Milk', 'Water'],
              right: 0,
              why: 'चा is cha plus ā, then य, ya: chāy. It is tea. दूध is milk and पानी is water.',
            },
            {
              do: 'He points to the second word',
              ask: 'It is दूध. How is it read?',
              replies: ['dudh, with a short u', 'dūdh, with a long ū', 'dīdh, with a long ī'],
              right: 1,
              why: 'The sign ू hangs below the letter and means the long “oo.” The word is dūdh, “milk.”',
            },
            {
              do: 'He points to the last word',
              ask: 'It is रोटी. How is it read?',
              replies: ['roṭī', 'raṭī', 'rūṭā'],
              right: 0,
              why: 'र plus ो is ro, and टी is ट with the long ī sign: ro-ṭī, flatbread. The vowel after ट is long, not short.',
            },
            { do: 'Order a cup', see: 'Raju hands you a clay cup, a kulhar: “चाय। गरम चाय।” You read the words in his hand and drink. The clay smells of rain.' },
          ],
          record: 'Write the four menu words in Devanagari and romanization, and what each means.',
          after: 'You read a real menu. The rest of the script is practice and a few joined letters, which are next class.',
        },
      },
      {
        check: {
          ask: 'डाल is “a branch,” said with the tongue curled back. Which letter begins it?',
          replies: ['द', 'ड', 'त'],
          right: 1,
          why: 'ड is the curled-tongue d (ḍ). द is the d with the tongue on the teeth, and त is a t. So डाल, ḍāl, is a branch.',
        },
      },
      {
        check: {
          ask: 'In किताब, the sign ि is written first. How is the word read?',
          replies: ['ti-kaab', 'ik-taab', 'ki-taab', 'kai-taab'],
          right: 2,
          why: 'ि is written before the consonant but read after it: क then ि is ki. Then ता and ब: ki-taab, “book.”',
        },
      },
      {
        check: {
          ask: 'Which spelling is दूध, “milk,” with a long “oo”?',
          replies: ['दुध', 'दूध', 'दीध', 'दोध'],
          right: 1,
          why: 'ू is the long “oo” sign, and ु is the short one. दीध and दोध have the wrong vowel.',
        },
      },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): water', accept: ['पानी', 'paani', 'pani', 'paanee', 'panee'], hint: 'paa-… (long ā, then ī)' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): milk', accept: ['दूध', 'doodh', 'dudh', 'duudh', 'dūdh'], hint: 'doo-… (long ū)' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): tea', accept: ['चाय', 'chai', 'chay', 'chaay', 'chaai'], hint: 'chaa-…' } },
      { listen: { text: 'किताब', ask: 'Which word did you hear?', replies: ['book', 'door', 'water'], right: 0, why: 'किताब is kitāb, “book.” You read ि first, but you say it after the k.' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write क with each of the nine signs, with its sound, and underline the sign that is written before the letter.',
          example: 'का kā · कि ki · की kī · कु ku · कू kū · के ke · कै kai · को ko · कौ kau — ि comes before',
        },
      },
      { say: 'You can read now. Slowly, but you can. Next class: joined letters, nasal marks and the dot below, then your first real sentences.' },
    ],
    recap: [
      'Vowels inside words are signs on the consonant: का कि की कु कू के कै को कौ. No sign means a.',
      'ि is written before the consonant but read after it. Short ि and ु, long ी and ू.',
      'र takes ु and ू in a special way: रु and रू.',
      'Real words are consonants plus signs: नाम, पानी, दूध, चाय, रोटी, किताब.',
    ],
    words: [
      { term: 'मात्रा (mātrā)', means: 'a vowel sign', say: 'maa-traa' },
      { term: 'नाम (nām)', means: 'name', say: 'naam' },
      { term: 'पानी (pānī)', means: 'water', say: 'paa-nee' },
      { term: 'दूध (dūdh)', means: 'milk', say: 'doodh, ending in a breathy dh' },
      { term: 'चाय (chāy)', means: 'tea', say: 'chaa-y' },
      { term: 'रोटी (roṭī)', means: 'flatbread', say: 'roh-tee, tongue curled back' },
      { term: 'किताब (kitāb)', means: 'book', say: 'ki-taab' },
      { term: 'दिन (din)', means: 'day', say: 'din, tongue on the teeth' },
      { term: 'रात (rāt)', means: 'night', say: 'raat' },
      { term: 'काम (kām)', means: 'work', say: 'kaam' },
      { term: 'दाल (dāl)', means: 'lentils', say: 'daal, tongue on the teeth' },
      { term: 'डाल (ḍāl)', means: 'a branch', say: 'daal, tongue curled back' },
    ],
    homework: {
      deed: 'Read ten Hindi words aloud from a real page',
      how: 'Open the Hindi Wikipedia home page (hi.wikipedia.org) or any Hindi sign, label or menu. Find ten short words made of letters you know. Sound each one out slowly, add the signs, drop the last a, and write the ten words with romanization.',
      link: 'https://hi.wikipedia.org',
    },
  },
  {
    "id": "hind101-5",
    "title": "Sound out any word: a four-step method",
    "minutes": 12,
    "goals": [
      "Read an unfamiliar word with four steps",
      "Avoid the three most common slips: the last a, ि and त/ट",
      "Check a reading against a romanization"
    ],
    "steps": [
      {
        "say": "Last unit you learned the parts. Now you read whole words, slowly and on purpose. I want you to have a method, not a guess.",
        "board": {
          "title": "Sound out any word",
          "lines": [
            "1  Find each consonant and its signs",
            "2  Say each syllable, with the built-in a",
            "3  Fix ि: written first, read after",
            "4  Drop the last a, then say it smoothly"
          ]
        }
      },
      {
        "say": "Step one: find the blocks. Each consonant plus any sign above, below, before or after it is one syllable. Take the word सेब."
      },
      {
        "say": "स with the े sign is se. Then ब, which has no sign. The last a of a word is dropped, so ब is just “b”. Put together: se-b, seb. It means apple.",
        "board": {
          "title": "Worked example: सेब",
          "lines": [
            "स + े = से    se",
            "ब = b    (the last a is dropped)",
            "से + ब = seb",
            "Meaning: apple"
          ]
        }
      },
      {
        "phrase": {
          "text": "सेब",
          "say": "seb · sayb",
          "means": "Apple"
        }
      },
      {
        "say": "Say it aloud as you decode. Your mouth remembers what your eyes only skim."
      },
      {
        "say": "Now जलेबी, the sweet orange spiral. Find the blocks: ज, then ले, because the े sits on ल, then बी. So ja-le-bī."
      },
      {
        "phrase": {
          "text": "जलेबी",
          "say": "jalebī · juh-leh-bee",
          "means": "Jalebi, the orange spiral sweet"
        }
      },
      {
        "say": "Notice that the last letter, बी, has a sign. The drop-the-last-a rule only applies when the last letter has no sign. So you say the full ī."
      },
      {
        "check": {
          "ask": "How do you read चावल, “rice”?",
          "replies": [
            "chā-va-la",
            "chāval",
            "chāvl",
            "chi-vāl"
          ],
          "right": 1,
          "why": "चा is chā, व is va and ल is a last letter with no sign, so its a drops: chāval. The middle a stays."
        }
      },
      {
        "say": "Now a longer one with the last-a rule at work: टमाटर. ट is ṭa, मा is mā, टर is ṭar, with the a dropped. ṭa-mā-ṭar, tomato.",
        "board": {
          "title": "Longer word: टमाटर",
          "lines": [
            "ट ṭa + मा mā + ट ṭa + र r",
            "ṭa · mā · ṭar",
            "Say it smoothly: ṭamāṭar",
            "Tomato"
          ]
        }
      },
      {
        "phrase": {
          "text": "टमाटर",
          "say": "ṭamāṭar · tuh-maa-tur",
          "means": "Tomato"
        }
      },
      {
        "speak": {
          "text": "टमाटर",
          "say": "ṭamāṭar · tuh-maa-tur",
          "means": "Tomato"
        }
      },
      {
        "say": "Three slips beat everyone at first. One: saying the last a, so “kamala” for कमल. Two: reading ि before the letter. Three: mixing त with ट.",
        "board": {
          "title": "Three common slips",
          "lines": [
            "1  Reading the last a: कमल is kamal, not kamala",
            "2  ि is written first but read AFTER its letter",
            "3  त (teeth) is not ट (curled): तन, टन",
            "Fix: go slowly, say each syllable aloud"
          ]
        }
      },
      {
        "check": {
          "ask": "Which reading of दही, “yogurt,” is right?",
          "replies": [
            "dahī",
            "dihā",
            "daha",
            "dahi-a"
          ],
          "right": 0,
          "why": "द is da, ह is ha and ही is hī. दही is da-hī. The ी sign is long and sits on ह, not on द."
        }
      },
      {
        "phrase": {
          "text": "दही",
          "say": "dahī · duh-hee",
          "means": "Yogurt"
        }
      },
      {
        "say": "A quick check on your own work: does what you read sound like a Hindi word? An odd extra a at the end usually means you read the last a."
      },
      {
        "speak": {
          "text": "दही",
          "say": "dahī · duh-hee",
          "means": "Yogurt"
        }
      },
      {
        "phrase": {
          "text": "केला",
          "say": "kelā · keh-laa",
          "means": "Banana"
        }
      },
      {
        "speak": {
          "text": "केला",
          "say": "kelā · keh-laa",
          "means": "Banana"
        }
      },
      {
        "lab": {
          "title": "Decode a basket of food at the slates",
          "at": 1,
          "intro": "Come to the writing slates. Meenu has set out cards, each with one word. Decode them with the four steps.",
          "steps": [
            {
              "do": "Turn over the first card",
              "see": "It says आलू. Meenu waits. “Slowly. Blocks first.” आ is ā, लू is lū: ā-lū."
            },
            {
              "do": "Say it, then guess its meaning",
              "ask": "आलू is a vegetable. Which one?",
              "replies": [
                "Tomato",
                "Potato",
                "Banana"
              ],
              "right": 1,
              "why": "आलू is potato. Tomato is टमाटर and banana is केला."
            },
            {
              "do": "Turn over the second card",
              "see": "It says मटर. Three letters, no signs, so the a is built in. The last a drops: ma-ṭar."
            },
            {
              "do": "Read it",
              "ask": "Which reading is right?",
              "replies": [
                "matara",
                "maṭar",
                "maṭṭar"
              ],
              "right": 1,
              "why": "म is ma, ट is ṭa, र is ra, and the last a drops: maṭar. It means peas."
            },
            {
              "do": "Check the third card with Meenu",
              "see": "It says दवा. You read da-vā, and Meenu smiles. It means medicine. Ask a pharmacist, never a guess, about real medicine."
            }
          ],
          "record": "Which of the four steps did you forget first? Write it down.",
          "after": "You decoded three new words with a method, and a method works on any word."
        }
      },
      {
        "say": "That is the loop: decode, say it, check the meaning and mark the slip. Do it ten times and the steps fade into habit.",
        "board": {
          "title": "Check your own work",
          "lines": [
            "Did I drop the last a, only if it had no sign?",
            "Did I read ि after its letter?",
            "Is it त or ट? Teeth or curl?",
            "Does it sound like a real word?",
            "Say it aloud once more"
          ]
        }
      },
      {
        "say": "Now one on paper, with nobody helping. Type your reading in plain letters, with no special marks."
      },
      {
        "solve": {
          "title": "Read a word",
          "prompt": "Type the romanization, in plain letters with no marks, of the word मटर, “peas.”",
          "answer": "matar",
          "accept": [
            "maṭar",
            "mattar"
          ],
          "hints": [
            "Three letters with no signs: each has an a.",
            "The last a of a word is dropped.",
            "ma + ṭa + r."
          ],
          "solution": "म = ma, ट = ṭa, र = ra. Drop the last a: ma-ṭa-r, maṭar. In plain letters, matar.",
          "after": "Right. Plain letters for ṭ are fine while you are learning."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: apple",
          "accept": [
            "सेब",
            "seb",
            "sayb"
          ],
          "hint": "se…"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: tomato",
          "accept": [
            "टमाटर",
            "tamatar",
            "ṭamāṭar",
            "tomatar"
          ],
          "hint": "ṭamā…"
        }
      },
      {
        "listen": {
          "text": "केला",
          "ask": "What fruit did she say?",
          "replies": [
            "Banana",
            "Apple",
            "Tomato"
          ],
          "right": 0,
          "why": "केला is banana, kelā. Apple is सेब, seb."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the four steps in your own words, and one word you decoded with them.",
          "example": "blocks; each syllable with a; ि after; drop the last a. Word: दही, dahī"
        }
      },
      {
        "say": "Good. Next lesson we train your ears, because reading is half. The other half is hearing the difference."
      }
    ],
    "recap": [
      "Four steps: find the blocks, say each syllable, fix ि, drop the last a.",
      "The last a is dropped only when the last letter has no sign: चावल is chāval, जलेबी is jalebī.",
      "The slips to watch: reading the last a, reading ि early, and swapping त and ट.",
      "Check your reading against a romanization, and say the word aloud."
    ],
    "words": [
      {
        "term": "सेब (seb)",
        "means": "apple",
        "say": "seb"
      },
      {
        "term": "केला (kelā)",
        "means": "banana",
        "say": "keh-laa"
      },
      {
        "term": "आलू (ālū)",
        "means": "potato",
        "say": "aa-loo"
      },
      {
        "term": "टमाटर (ṭamāṭar)",
        "means": "tomato",
        "say": "tuh-maa-tur"
      },
      {
        "term": "मटर (maṭar)",
        "means": "peas",
        "say": "muh-tur"
      },
      {
        "term": "चावल (chāval)",
        "means": "rice",
        "say": "chaa-vul"
      },
      {
        "term": "दवा (davā)",
        "means": "medicine",
        "say": "duh-vaa"
      },
      {
        "term": "जलेबी (jalebī)",
        "means": "jalebi, an orange spiral sweet",
        "say": "juh-leh-bee"
      },
      {
        "term": "दही (dahī)",
        "means": "yogurt",
        "say": "duh-hee"
      },
      {
        "term": "आम (ām)",
        "means": "mango",
        "say": "aam"
      }
    ],
    "homework": {
      "deed": "Decode ten food words with the four steps and write a decode log",
      "how": "1. Find a Hindi recipe page, menu photo or food package. 2. Pick ten short words made of letters and signs you know. 3. For each, write the word, your reading in romanization, and what you think it means. 4. Check at least five against an online dictionary. 5. Circle your mistakes and note which of the three slips each was.",
      "link": "https://en.wiktionary.org"
    }
  },
  {
    "id": "hind101-6",
    "title": "Minimal pairs: training your ear",
    "minutes": 12,
    "goals": [
      "Hear the difference between short and long vowels",
      "Hear plain against puffed, and teeth against curl",
      "Test your own pronunciation with simple checks"
    ],
    "steps": [
      {
        "say": "You can read now. Today we train the ear. Hindi has pairs of words that English ears hear as one, and a wrong one can change your meaning.",
        "board": {
          "title": "Minimal pairs",
          "lines": [
            "Two words that differ by one sound",
            "Short against long: कम / काम",
            "Plain against puffed: पल / फल",
            "Teeth against curl: दाल / डाल",
            "Hear it, say it, check it"
          ]
        }
      },
      {
        "say": "First, length. कम, kam, means less. काम, kām, means work. The long ā is held about twice as long as the short a."
      },
      {
        "phrase": {
          "text": "कम",
          "say": "kam · kum",
          "means": "Less"
        }
      },
      {
        "phrase": {
          "text": "काम",
          "say": "kām · kaam",
          "means": "Work"
        }
      },
      {
        "listen": {
          "text": "काम",
          "ask": "Which word did she say?",
          "replies": [
            "Less (kam)",
            "Work (kām)",
            "Water"
          ],
          "right": 1,
          "why": "The long ā in काम is held longer. कम, with the short a, is “less.”"
        }
      },
      {
        "say": "So when you say काम, hold the vowel. Count “one-and” in your head: short is quick, long is slow."
      },
      {
        "say": "Second, the puff. पल, pal, is a moment. फल, phal, is fruit. The फ is a p with a burst of air after it, and it is not an English f.",
        "board": {
          "title": "Plain against puffed",
          "lines": [
            "पल  pal   — a moment",
            "फल  phal   — fruit",
            "बात  bāt   — talk, a matter",
            "भात  bhāt   — cooked rice"
          ]
        }
      },
      {
        "say": "English hides this, because an English p puffs or not by its place in the word. Try pin and spin with a paper: pin puffs, spin barely does."
      },
      {
        "say": "A test you can do alone: hold a thin strip of paper in front of your lips. Say पल, and it barely moves. Say फल, and it jumps."
      },
      {
        "phrase": {
          "text": "फल",
          "say": "phal · phul",
          "means": "Fruit"
        }
      },
      {
        "speak": {
          "text": "फल",
          "say": "phal · phul",
          "means": "Fruit"
        }
      },
      {
        "listen": {
          "text": "भात",
          "ask": "Which word did she say?",
          "replies": [
            "A matter (bāt)",
            "Cooked rice (bhāt)",
            "A moment (pal)"
          ],
          "right": 1,
          "why": "भात has a puff of air after the b: bhāt, cooked rice. बात, bāt, has none."
        }
      },
      {
        "say": "Third, teeth against curl. दाल, dāl, is lentils. डाल, ḍāl, is a branch. For ड the tongue tip curls back to the roof of the mouth.",
        "board": {
          "title": "Teeth against curl",
          "lines": [
            "दाल  dāl   — lentils (teeth)",
            "डाल  ḍāl   — a branch (curl)",
            "तन  tan   — body (teeth)",
            "टन  ṭan   — a ton (curl)"
          ]
        }
      },
      {
        "phrase": {
          "text": "दाल",
          "say": "dāl · daal",
          "means": "Lentils"
        }
      },
      {
        "phrase": {
          "text": "डाल",
          "say": "ḍāl · ḍaal",
          "means": "A branch"
        }
      },
      {
        "speak": {
          "text": "दाल",
          "say": "dāl · daal",
          "means": "Lentils"
        }
      },
      {
        "check": {
          "ask": "You ask a cook for दाल but curl your tongue, saying डाल. What might happen?",
          "replies": [
            "Nothing, they are the same",
            "She hears “a branch,” and smiles",
            "She hears “rice”",
            "She thinks you said hello"
          ],
          "right": 1,
          "why": "डाल means branch. People usually guess your meaning from the dinner table, but you want to be clear."
        }
      },
      {
        "say": "Your English d and t sit in between. A Hindi ear hears them as curled, so to say दाल you must really touch your teeth."
      },
      {
        "say": "Do not worry if you are not perfect. Hindi speakers are generous with learners, and context helps. But a trained ear fixes your own mouth too."
      },
      {
        "lab": {
          "title": "The paper test at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. Professor Bhatnagar has a thin strip of paper, a mirror and a pair of cards. Test your own mouth.",
          "steps": [
            {
              "do": "Hold the paper before your lips and say पल",
              "see": "The paper barely stirs. The p is plain, with little air after it."
            },
            {
              "do": "Say फल",
              "see": "The paper flutters hard. The phal has a burst of air after the p."
            },
            {
              "do": "Predict",
              "ask": "You say भात, bhāt. What does the paper do?",
              "replies": [
                "Barely moves",
                "Flutters",
                "Falls off the table"
              ],
              "right": 1,
              "why": "भ is a puffed b. It carries a burst of air, so the paper moves."
            },
            {
              "do": "Look in the mirror and say डाल",
              "see": "Your tongue tip is curled back and not touching your teeth. It looks different from दाल, where the tip rests on the teeth."
            }
          ],
          "record": "Which pair was hardest for your mouth, and why?",
          "after": "You tested your own pronunciation with a strip of paper, and that costs nothing."
        }
      },
      {
        "say": "That is the whole drill: hear it, say it, test it. Do it with every new pair you meet.",
        "board": {
          "title": "Your ear drill",
          "lines": [
            "Say the pair slowly, twice",
            "Test with paper or mirror",
            "Record it and listen back",
            "Mark each as clear, unsure or same",
            "Repeat only the unsure ones"
          ]
        }
      },
      {
        "check": {
          "ask": "Which pair differs only in length?",
          "replies": [
            "पल / फल",
            "दाल / डाल",
            "कम / काम",
            "तन / टन"
          ],
          "right": 2,
          "why": "कम is short and काम is long. The other pairs differ by a puff or by the curl of the tongue."
        }
      },
      {
        "speak": {
          "text": "काम",
          "say": "kām · kaam",
          "means": "Work"
        }
      },
      {
        "listen": {
          "text": "टन",
          "ask": "Which word did she say?",
          "replies": [
            "Body (tan)",
            "A ton (ṭan)",
            "A branch"
          ],
          "right": 1,
          "why": "टन, ṭan, is the curled sound, a ton. तन, tan, is the teeth sound and means body."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: work (the long ā)",
          "accept": [
            "काम",
            "kaam",
            "kām",
            "kam kaam"
          ],
          "hint": "kā…"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: fruit",
          "accept": [
            "फल",
            "phal",
            "fal"
          ],
          "hint": "ph…"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write one pair for each contrast: length, puff, curl, with the meaning of each word.",
          "example": "kam/kām (less/work); pal/phal (moment/fruit); dāl/ḍāl (lentils/branch)"
        }
      },
      {
        "say": "Pairs are everywhere in Hindi, so you will meet many more. The method stays the same: slow, test, record."
      },
      {
        "say": "For homework you will record yourself, because your own ears are a tough audience. Hearing yourself is the quickest way to improve."
      }
    ],
    "recap": [
      "Short a and long ā are different words: कम is less, काम is work.",
      "Puffed letters carry a burst of air: पल is a moment, फल is fruit.",
      "ट ड curl the tongue back; त द rest it on the teeth: दाल, डाल.",
      "Test yourself with a strip of paper, a mirror and a recording."
    ],
    "words": [
      {
        "term": "कम (kam)",
        "means": "less",
        "say": "kum"
      },
      {
        "term": "काम (kām)",
        "means": "work",
        "say": "kaam"
      },
      {
        "term": "पल (pal)",
        "means": "a moment",
        "say": "pul"
      },
      {
        "term": "फल (phal)",
        "means": "fruit",
        "say": "phul"
      },
      {
        "term": "बात (bāt)",
        "means": "talk; a matter",
        "say": "baat"
      },
      {
        "term": "भात (bhāt)",
        "means": "cooked rice",
        "say": "bhaat"
      },
      {
        "term": "दाल (dāl)",
        "means": "lentils",
        "say": "daal"
      },
      {
        "term": "डाल (ḍāl)",
        "means": "a branch",
        "say": "ḍaal"
      },
      {
        "term": "तन (tan)",
        "means": "body",
        "say": "tun"
      },
      {
        "term": "टन (ṭan)",
        "means": "a ton",
        "say": "ṭun"
      }
    ],
    "homework": {
      "deed": "Record five minimal pairs and listen back",
      "how": "1. Open the voice recorder on your phone. 2. Say each pair twice: कम काम, पल फल, बात भात, दाल डाल, तन टन. 3. Listen back and mark each pair as clear, unsure or the same. 4. Look up your unsure ones on an audio dictionary and compare. 5. Save the recording and your marks.",
      "link": "https://forvo.com"
    }
  },
  {
    "id": "hind101-7",
    "title": "Writing by hand: shapes and look-alikes",
    "minutes": 12,
    "goals": [
      "Write letters with a steady direction and the line last",
      "Tell the look-alike pairs by sound and by position in the grid",
      "Practice handwriting with a method that sticks"
    ],
    "steps": [
      {
        "say": "Reading is recognizing. Writing is remembering, and it teaches your eye what to look for. Ten minutes by hand beats an hour of staring.",
        "board": {
          "title": "Writing by hand",
          "lines": [
            "Left to right, top to bottom",
            "Letters first, the line LAST",
            "Say each letter as you write it",
            "Compare with a printed model",
            "Copy slowly, then from memory"
          ]
        }
      },
      {
        "say": "Here is why handwriting works. Your hand must choose every curve, so your eye must notice every curve."
      },
      {
        "say": "Some letters look alike, and everyone confuses them at first. Here are the four pairs I want you to watch: ब and व, घ and ध, म and भ, and प and ष.",
        "board": {
          "title": "Four look-alike pairs",
          "lines": [
            "ब ba   and   व va",
            "घ gha   and   ध dha",
            "म ma   and   भ bha",
            "प pa   and   ष sha"
          ]
        }
      },
      {
        "say": "Do not just memorize shapes. Pair each shape with its sound: say it, look at it, write it, say it again. That is three senses at once."
      },
      {
        "say": "Try a whole word now. बहुत has four letters. Write them, say them, and draw the line last."
      },
      {
        "phrase": {
          "text": "बहुत",
          "say": "bahut · buh-hut",
          "means": "Very; a lot"
        }
      },
      {
        "say": "Another trick is position in the grid. घ is in the throat row and ध is in the teeth row. If you know the row, you can narrow the pair down."
      },
      {
        "check": {
          "ask": "You see a letter and are not sure whether it is म or भ. The word is भात, “cooked rice.” Which letter fits?",
          "replies": [
            "म, said ma",
            "भ, said bha",
            "Neither",
            "Both"
          ],
          "right": 1,
          "why": "भात is bhāt, a puffed b. म is ma with lips together and no puff. Use the sound and the word to decide."
        }
      },
      {
        "say": "A few letters are drawn a little differently by hand than in print. Copy from a handwriting sample or a teacher, not only from a font."
      },
      {
        "phrase": {
          "text": "सब ठीक है।",
          "say": "sab ṭhīk hai · sub theek hai",
          "means": "Everything is fine."
        }
      },
      {
        "phrase": {
          "text": "ब",
          "say": "ba · buh",
          "means": "The letter ba"
        }
      },
      {
        "phrase": {
          "text": "व",
          "say": "va · vuh",
          "means": "The letter va, between v and w"
        }
      },
      {
        "speak": {
          "text": "बहुत",
          "say": "bahut · buh-hut",
          "means": "Very; a lot"
        }
      },
      {
        "say": "A method for homework. Day one: a row of each letter, said aloud. Day two: cover the model and write from memory. Mark misses and repeat only those.",
        "board": {
          "title": "A handwriting plan",
          "lines": [
            "Row of each letter, saying it",
            "Cover the model and write it again",
            "Mark every miss with a dot",
            "Redo only the dotted letters",
            "Five minutes a day beats an hour a week"
          ]
        }
      },
      {
        "say": "Do not aim for beauty. Neat and steady beats fancy: keep letters the same height and let the line run through them all."
      },
      {
        "speak": {
          "text": "ब",
          "say": "ba · buh",
          "means": "The letter ba"
        }
      },
      {
        "speak": {
          "text": "व",
          "say": "va · vuh",
          "means": "The letter va, between v and w"
        }
      },
      {
        "say": "Five minutes a day is plenty. Tie it to a habit you already have, like after brushing your teeth.",
        "board": {
          "title": "A habit that sticks",
          "lines": [
            "Same time each day",
            "Same place, pen and paper ready",
            "Five minutes, no more",
            "Tick a calendar when done"
          ]
        }
      },
      {
        "check": {
          "ask": "You wrote a page, cover the model, and got six letters wrong. What is the best next step?",
          "replies": [
            "Rewrite the whole page",
            "Rewrite only the six, then test again tomorrow",
            "Stop, because you are bad at it",
            "Look at them more"
          ],
          "right": 1,
          "why": "Practice what failed. Short, repeated tests on the misses are the quickest way to remember."
        }
      },
      {
        "code": {
          "title": "Say how you tell a pair apart",
          "kind": "write",
          "prompt": "Pick one look-alike pair from today, such as ba and va. In three or more sentences, say how you tell them apart: by sound, by the grid or by the word they appear in.",
          "starter": "ba and va look the same.",
          "tests": [
            {
              "name": "At least 3 sentences",
              "sentences": [
                3,
                8
              ]
            },
            {
              "name": "About 30 to 100 words",
              "words": [
                30,
                100
              ]
            },
            {
              "name": "Names a pair (ba, va, gha, dha, ma, bha, pa or sha)",
              "uses": "\\b(ba|va|gha|dha|ma|bha|pa|sha)\\b",
              "flags": "i"
            },
            {
              "name": "Says how you tell them apart",
              "uses": "(sound|grid|row|word|mouth|lips)",
              "flags": "i"
            }
          ],
          "hints": [
            "Name your pair, then give two ways.",
            "Try: I say it aloud; I check the row of the grid; I look at the whole word."
          ],
          "solution": "I mix up ba and va, so I use two checks. First, I say the sound aloud: ba closes both lips, and va is softer. Second, I look at the whole word, because बहुत begins with a ba, which I can feel in my closed lips. If I am still not sure, I check the grid, where ba sits in the lips row.",
          "review": "A student who names a real pair and gives at least two real ways to tell it apart, by sound, position or word.",
          "after": "Good. A rule you wrote yourself is a rule you will remember."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: very; a lot",
          "accept": [
            "बहुत",
            "bahut",
            "bahot",
            "bahuth"
          ],
          "hint": "ba…"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Everything is fine.",
          "accept": [
            "सब ठीक है",
            "sab theek hai",
            "sab thik hai",
            "sab ṭhīk hai",
            "sub theek hai"
          ],
          "hint": "sab …"
        }
      },
      {
        "listen": {
          "text": "व",
          "ask": "Which letter was named?",
          "replies": [
            "ba (ब)",
            "va (व)",
            "bha (भ)"
          ],
          "right": 1,
          "why": "व is va, softer than ba, with the lip near the teeth. ब is ba and भ is the puffed bha."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Pick your two most confusing letters and write one rule for telling them apart.",
          "example": "ba is lips together; va is softer. Check the word: बहुत has ba"
        }
      },
      {
        "say": "One more tool: a printed chart of the whole garland on your wall. Glance at it daily and check your pairs against it."
      },
      {
        "say": "Keep your pen in your hand. Next lesson you put letters into the first sentences you can say and write."
      }
    ],
    "recap": [
      "Write left to right, top to bottom, with the line last, and say each letter as you write it.",
      "Tell look-alikes by sound, by the word they sit in and by their row of the grid.",
      "Test from memory and redo only what you missed.",
      "A few letters are written differently by hand than in print: copy from a handwritten model too."
    ],
    "words": [
      {
        "term": "बहुत (bahut)",
        "means": "very; a lot",
        "say": "buh-hut"
      },
      {
        "term": "सब ठीक है (sab ṭhīk hai)",
        "means": "everything is fine",
        "say": "sub theek hai"
      },
      {
        "term": "ब (ba)",
        "means": "the letter ba",
        "say": "buh"
      },
      {
        "term": "व (va)",
        "means": "the letter va",
        "say": "vuh"
      },
      {
        "term": "घ (gha)",
        "means": "the letter gha",
        "say": "ghuh"
      },
      {
        "term": "ध (dha)",
        "means": "the letter dha",
        "say": "dhuh"
      },
      {
        "term": "म (ma)",
        "means": "the letter ma",
        "say": "muh"
      },
      {
        "term": "भ (bha)",
        "means": "the letter bha",
        "say": "bhuh"
      }
    ],
    "homework": {
      "deed": "Write each letter pair by hand, then test yourself from memory",
      "how": "1. On paper, write a row of ten for each of ब, व, घ, ध, म, भ, प, ष, saying each aloud. 2. Cover the page and write them again in a new row. 3. Dot every miss. 4. Redo only the dotted ones. 5. Keep the page. It is the start of your project."
    }
  },
  {
    "id": "hind101-8",
    "title": "Short sentences with यह, वह and है",
    "minutes": 12,
    "goals": [
      "Say what a thing is with यह … है",
      "Ask “What is this?” and answer",
      "Say “not” with नहीं and agree with ठीक है"
    ],
    "steps": [
      {
        "say": "Time to put your reading to work. With three small words you can name things and ask about them: यह, वह and है. You know है already.",
        "board": {
          "title": "Naming things",
          "lines": [
            "यह  yah   — this",
            "वह  vah   — that; he, she",
            "है  hai   — is",
            "यह चाय है।   This is tea.",
            "वह आम है।   That is a mango."
          ]
        }
      },
      {
        "say": "Spelling and sound differ a little. You write यह, yah, and you usually hear “yeh.” You write वह, vah, and you usually hear “voh.” Both are normal."
      },
      {
        "phrase": {
          "text": "यह चाय है।",
          "say": "yah chāy hai · yeh chaay hai",
          "means": "This is tea."
        }
      },
      {
        "phrase": {
          "text": "वह आम है।",
          "say": "vah ām hai · voh aam hai",
          "means": "That is a mango."
        }
      },
      {
        "speak": {
          "text": "यह चाय है।",
          "say": "yah chāy hai · yeh chaay hai",
          "means": "This is tea."
        }
      },
      {
        "say": "Notice what is missing: there is no “a” or “the.” Hindi has no little article words, so चाय is tea, a tea or the tea."
      },
      {
        "say": "The verb is last again, as in मेरा नाम अनु है. So “this tea is,” यह चाय है. To ask, add क्या, “what”: यह क्या है?",
        "board": {
          "title": "Asking and answering",
          "lines": [
            "यह क्या है?   What is this?",
            "यह दूध है।   This is milk.",
            "यह रोटी है।   This is flatbread.",
            "यह क्या है? = this what is?",
            "The answer fills the space of क्या"
          ]
        }
      },
      {
        "phrase": {
          "text": "यह क्या है?",
          "say": "yah kyā hai? · yeh kyaa hai",
          "means": "What is this?"
        }
      },
      {
        "speak": {
          "text": "यह क्या है?",
          "say": "yah kyā hai? · yeh kyaa hai",
          "means": "What is this?"
        }
      },
      {
        "check": {
          "ask": "Raju holds up a cup and you ask, “यह क्या है?” What would he say?",
          "replies": [
            "वह रात है।",
            "यह चाय है।",
            "मेरा नाम चाय है।",
            "जी नहीं, धन्यवाद।"
          ],
          "right": 1,
          "why": "यह क्या है asks “what is this?” and the answer is a name of the thing: यह चाय है."
        }
      },
      {
        "say": "To say “is not,” put नहीं before है. यह दूध नहीं है means “this is not milk.” You already know नहीं from जी नहीं, and it does the same work."
      },
      {
        "phrase": {
          "text": "यह दूध नहीं है।",
          "say": "yah dūdh nahīṅ hai · yeh doodh nuh-hee(n) hai",
          "means": "This is not milk."
        }
      },
      {
        "say": "One more small, valuable phrase: ठीक है, “okay.” You know ठीक from मैं ठीक हूँ. With है after it, it agrees, accepts or approves.",
        "board": {
          "title": "ठीक है — okay",
          "lines": [
            "ठीक है।   ṭhīk hai.   Okay.",
            "जी, ठीक है।   Yes, that’s fine. (polite)",
            "यह ठीक नहीं है।   This is not okay.",
            "Use it to agree, to accept, to wrap up"
          ]
        }
      },
      {
        "phrase": {
          "text": "ठीक है।",
          "say": "ṭhīk hai · theek hai",
          "means": "Okay."
        }
      },
      {
        "speak": {
          "text": "ठीक है।",
          "say": "ṭhīk hai · theek hai",
          "means": "Okay."
        }
      },
      {
        "say": "Notice too that यह and वह do not change here for a man or a woman. Changes for gender begin in the next course."
      },
      {
        "check": {
          "ask": "Which sentence means “That is not a mango”?",
          "replies": [
            "वह आम नहीं है।",
            "वह आम है नहीं।",
            "आम वह है नहीं।",
            "नहीं है वह आम।"
          ],
          "right": 0,
          "why": "नहीं goes right before है: वह आम नहीं है. The sentence still ends with the verb."
        }
      },
      {
        "say": "Here are the four patterns together. Learn them as blocks: you can swap in any noun you know.",
        "board": {
          "title": "Four patterns",
          "lines": [
            "यह … है।   This is …",
            "यह क्या है?   What is this?",
            "यह … नहीं है।   This is not …",
            "ठीक है।   Okay.",
            "Swap in any noun you can read"
          ]
        }
      },
      {
        "say": "Practice makes it automatic. Point at anything near you and say यह … है. If you do not know the word, ask क्या है? and learn it."
      },
      {
        "lab": {
          "title": "Ask Raju what things are",
          "at": 2,
          "intro": "Come to the chai stall. Raju has put four things on the counter. Ask what each one is, and answer him back.",
          "steps": [
            {
              "do": "Point at the glass jar and ask",
              "see": "You say “यह क्या है?” Raju lifts the lid. “यह चीनी है,” he says. Sugar, chīnī."
            },
            {
              "do": "Read his answer",
              "ask": "What did Raju say?",
              "replies": [
                "This is tea",
                "This is sugar",
                "This is salt"
              ],
              "right": 1,
              "why": "चीनी is sugar. He used the same pattern: यह चीनी है."
            },
            {
              "do": "Point at the white crystals and say “यह चीनी है?”",
              "see": "Raju laughs and shakes his head. “जी नहीं. यह नमक है.” You nearly put salt in the tea."
            },
            {
              "do": "Answer him",
              "ask": "What did he say?",
              "replies": [
                "No, this is salt",
                "Yes, this is sugar",
                "No, thank you"
              ],
              "right": 0,
              "why": "जी नहीं is a polite no. नमक is salt, and he said यह नमक है, this is salt."
            },
            {
              "do": "Say you will take the tea",
              "see": "You say “ठीक है, चाय!” Raju fills a clay cup. “दस रुपये.”"
            }
          ],
          "record": "Write three “यह … है” sentences about things on your own desk, in romanization.",
          "after": "You named things, asked about them and corrected a mistake, all in Hindi."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: This is milk.",
          "accept": [
            "यह दूध है",
            "yah doodh hai",
            "yeh doodh hai",
            "ye doodh hai",
            "yah dūdh hai",
            "ye dudh hai"
          ],
          "hint": "yah … hai"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: What is this?",
          "accept": [
            "यह क्या है",
            "yah kya hai",
            "yeh kya hai",
            "ye kya hai",
            "yah kyā hai",
            "yeh kyaa hai"
          ],
          "hint": "yah … hai"
        }
      },
      {
        "listen": {
          "text": "यह नमक नहीं है।",
          "ask": "What did she say?",
          "replies": [
            "This is salt",
            "This is not salt",
            "That is not tea"
          ],
          "right": 1,
          "why": "The नहीं before है makes it “is not”: this is not salt."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write four sentences with यह … है, one of them a question and one with नहीं.",
          "example": "यह चाय है; यह क्या है?; यह आम नहीं है; वह दूध है"
        }
      },
      {
        "say": "वह also means he or she, and the sentence around it tells you which. For now, think “that one.”"
      },
      {
        "say": "Before Unit 3, take stock. You can greet, name yourself, read simple words and name things. That is already real, usable Hindi."
      },
      {
        "say": "That is the end of Practice. Next you leave the classroom, and see how people use these few words at work, with real customers."
      }
    ],
    "recap": [
      "यह … है names a thing and वह … है points at one farther away. The verb is last.",
      "यह क्या है? asks what a thing is, and the answer takes the place of क्या.",
      "नहीं goes before है to make “is not.”",
      "ठीक है means okay, and you use it to agree or wrap up."
    ],
    "words": [
      {
        "term": "यह (yah)",
        "means": "this",
        "say": "yeh"
      },
      {
        "term": "वह (vah)",
        "means": "that; he; she",
        "say": "voh"
      },
      {
        "term": "है (hai)",
        "means": "is",
        "say": "hai"
      },
      {
        "term": "क्या (kyā)",
        "means": "what",
        "say": "kyaa"
      },
      {
        "term": "नहीं (nahīṅ)",
        "means": "no; not",
        "say": "nuh-hee(n)"
      },
      {
        "term": "ठीक है (ṭhīk hai)",
        "means": "okay",
        "say": "theek hai"
      },
      {
        "term": "चीनी (chīnī)",
        "means": "sugar",
        "say": "chee-nee"
      },
      {
        "term": "नमक (namak)",
        "means": "salt",
        "say": "nuh-muk"
      },
      {
        "term": "दूध (dūdh)",
        "means": "milk",
        "say": "doodh"
      },
      {
        "term": "रोटी (roṭī)",
        "means": "flatbread",
        "say": "ro-tee"
      }
    ],
    "homework": {
      "deed": "Label ten things in your kitchen in Hindi with yah … hai sentences",
      "how": "1. Pick ten foods or things at home whose Hindi words you know or can look up. 2. On a sticky note or paper, write each as a sentence: यह दूध है. 3. Say each aloud as you stick it up. 4. Write one question and one नहीं sentence. 5. Take a photo of your labels.",
      "link": "https://en.wiktionary.org"
    }
  },
  {
    "id": "hind101-9",
    "title": "The front desk: greeting a guest by name",
    "minutes": 13,
    "goals": [
      "Greet a guest politely and ask for a name at a front desk",
      "Confirm a name’s spelling before it goes into a system",
      "Hand off the check-in in a clear note"
    ],
    "steps": [
      {
        "say": "Welcome to Unit 3. Now we use your Hindi the way people use it at work. First case: the front desk of a hotel, or a clinic, or any counter.",
        "board": {
          "title": "Case: the front desk",
          "lines": [
            "Neha works the evening desk of a U.S. hotel",
            "A guest named Ravi Kumar arrives",
            "Greet · ask the name · confirm it",
            "Then write the handoff note"
          ]
        }
      },
      {
        "say": "Neha does not speak much Hindi. She knows five phrases, and she uses them well. That is enough to make a guest feel welcome."
      },
      {
        "say": "First rule, and it is about people, not grammar: never assume. A guest with a Hindi-sounding name may speak English, Tamil, Gujarati or be from Ohio."
      },
      {
        "say": "So Neha greets in English first. If the guest answers in Hindi, she answers in Hindi. Let him lead.",
        "board": {
          "title": "Let the guest lead",
          "lines": [
            "Start with the language of the room",
            "If he speaks Hindi first, answer in Hindi",
            "Never ask “where are you really from?”",
            "A warm greeting is welcome in any language"
          ]
        }
      },
      {
        "phrase": {
          "text": "नमस्ते रवि जी।",
          "say": "namaste Ravi jī · nuh-muh-steh ruh-vee jee",
          "means": "Hello, Mr. Ravi."
        }
      },
      {
        "say": "Look at जी on the name. It honors him, like “Mr.” or “Ms.” It goes after a first name, and never on your own.",
        "board": {
          "title": "The desk script",
          "lines": [
            "नमस्ते रवि जी।   Hello, Mr. Ravi.",
            "आइए।   Please come in.",
            "आपका नाम क्या है?   What is your name?",
            "ठीक है, धन्यवाद।   Okay, thank you.",
            "फिर आइए।   Please come again."
          ]
        }
      },
      {
        "phrase": {
          "text": "आइए।",
          "say": "āiye · aa-ee-yeh",
          "means": "Please come in."
        }
      },
      {
        "speak": {
          "text": "नमस्ते रवि जी।",
          "say": "namaste Ravi jī · nuh-muh-steh ruh-vee jee",
          "means": "Hello, Mr. Ravi."
        }
      },
      {
        "phrase": {
          "text": "आपका नाम क्या है?",
          "say": "āpkā nām kyā hai? · aap-kaa naam kyaa hai",
          "means": "What is your name?"
        }
      },
      {
        "speak": {
          "text": "आपका नाम क्या है?",
          "say": "āpkā nām kyā hai? · aap-kaa naam kyaa hai",
          "means": "What is your name?"
        }
      },
      {
        "check": {
          "ask": "A guest with a Hindi-sounding name greets you in English. What should you do?",
          "replies": [
            "Answer in Hindi anyway",
            "Answer in English, and use Hindi only if he starts in it",
            "Ask him where he is from",
            "Say nothing and look at the screen"
          ],
          "right": 1,
          "why": "Let the guest choose the language. You can be warm without assuming anything about his background."
        }
      },
      {
        "say": "Next, the name itself. A reservation system needs exact letters. So Neha asks him to spell it, and then reads it back.",
        "board": {
          "title": "Names in the system",
          "lines": [
            "The reservation matches letters, not sounds",
            "Ask: “Could you spell that for me?”",
            "Read it back: R-A-V-I  K-U-M-A-R",
            "Match the spelling on his ID or card",
            "Never “fix” a name to an easier one"
          ]
        }
      },
      {
        "say": "Many Hindi names have several English spellings: Kumar and Kumaar, Meena and Mina. The person’s own spelling is the right one."
      },
      {
        "check": {
          "ask": "The card says “Ravi Kumar.” The guest says it is Kumaar. What do you do?",
          "replies": [
            "Keep Kumar, since it is easier",
            "Ask him which spelling is on his ID and use that",
            "Write both",
            "Skip the last name"
          ],
          "right": 1,
          "why": "Systems and IDs must match. Ask which spelling is on his ID, and use it. Never change a name to suit yourself."
        }
      },
      {
        "say": "Privacy, too. In a busy lobby, say a name quietly. And never say a room number out loud: write it down and slide it over the desk."
      },
      {
        "lab": {
          "title": "A check-in at the chai stall",
          "at": 2,
          "intro": "Come to the chai stall. Raju has agreed to play a guest checking in. You are the front desk.",
          "steps": [
            {
              "do": "Greet him with his name and जी",
              "see": "You say “नमस्ते राजू जी!” Raju brings his palms together and smiles at the respect."
            },
            {
              "do": "Ask his name",
              "ask": "Which question asks someone’s name?",
              "replies": [
                "आप कैसे हैं?",
                "आपका नाम क्या है?",
                "यह क्या है?"
              ],
              "right": 1,
              "why": "आपका नाम क्या है? is “What is your name?” The others ask how he is and what a thing is."
            },
            {
              "do": "He answers and spells it",
              "see": "Raju says “मेरा नाम राजू है” and spells it out in English letters: R-A-J-U. You write it on the card."
            },
            {
              "do": "Honor his name when you repeat it",
              "ask": "Which phrase repeats his name respectfully?",
              "replies": [
                "मेरा राजू",
                "राजू जी",
                "राजू नहीं है"
              ],
              "right": 1,
              "why": "जी after a name honors the person. मेरा राजू would mean “my Raju,” and the third says “Raju is not.”"
            },
            {
              "do": "Close the check-in",
              "see": "You say “ठीक है, धन्यवाद. फिर आइए!” Raju nods and takes his cup."
            }
          ],
          "record": "Which step would you do differently with a guest who answers in English?",
          "after": "That was the whole desk routine: greet, ask, confirm, close, and it took one minute."
        }
      },
      {
        "say": "Notice what you did not need: grammar. Five fixed phrases did the whole job, and that is how most real counters work."
      },
      {
        "phrase": {
          "text": "ठीक है।",
          "say": "ṭhīk hai · theek hai",
          "means": "Okay."
        }
      },
      {
        "phrase": {
          "text": "फिर आइए।",
          "say": "phir āiye · fir aa-ee-yeh",
          "means": "Please come again."
        }
      },
      {
        "speak": {
          "text": "फिर आइए।",
          "say": "phir āiye · fir aa-ee-yeh",
          "means": "Please come again."
        }
      },
      {
        "say": "A script is not cheating. Professionals script the routine so their minds are free for the guest in front of them."
      },
      {
        "say": "Last, the handoff. The next shift cannot hear what you said, so you write it down: who, when, what you confirmed and what he prefers."
      },
      {
        "code": {
          "title": "Write the handoff note",
          "kind": "write",
          "prompt": "Write a short note for the next shift: guest Ravi Kumar checked in, how you greeted him, that you confirmed his spelling, and which language he prefers.",
          "starter": "Ravi checked in.",
          "tests": [
            {
              "name": "Three to six sentences",
              "sentences": [
                3,
                6
              ]
            },
            {
              "name": "About 30 to 110 words",
              "words": [
                30,
                110
              ]
            },
            {
              "name": "Uses his name",
              "uses": "Ravi"
            },
            {
              "name": "Says ji after his name once",
              "uses": "\\bji\\b",
              "flags": "i"
            },
            {
              "name": "Says the spelling was confirmed",
              "uses": "spell",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with who and when: Ravi Kumar checked in at 6 PM.",
            "Then say how you greeted him, with “Ravi ji.”",
            "End with which language he prefers."
          ],
          "solution": "Ravi Kumar checked into room 214 at 6 PM. I greeted him with “Namaste, Ravi ji” and asked his name. I confirmed the spelling, R-A-V-I K-U-M-A-R, with him, and it matches the reservation. He answered in English after the greeting, so please use English unless he starts in Hindi.",
          "review": "A short, factual note someone could act on: the guest, the greeting, the confirmed spelling, the language he prefers. No guessing about his background.",
          "after": "That note is exactly what a manager wants to find at the start of a shift."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Hello, Mr. Ravi.",
          "accept": [
            "नमस्ते रवि जी",
            "namaste ravi ji",
            "namaste ravi jee",
            "namaste Ravi jī"
          ],
          "hint": "namaste … ji"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: What is your name?",
          "accept": [
            "आपका नाम क्या है",
            "aapka naam kya hai",
            "apka naam kya hai",
            "aapka nam kya hai",
            "āpkā nām kyā hai"
          ],
          "hint": "aapka …"
        }
      },
      {
        "listen": {
          "text": "आपका नाम क्या है?",
          "ask": "What did she ask?",
          "replies": [
            "How are you?",
            "What is your name?",
            "What is this?"
          ],
          "right": 1,
          "why": "आपका नाम क्या है? is “What is your name?” It has नाम, name, in the middle."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the five steps of a front-desk check-in in your own words.",
          "example": "greet in his language; ask his name; have him spell it; read it back; write the note"
        }
      },
      {
        "say": "You have a skill you can use at any counter. Next case: names in a spreadsheet, side by side in two scripts."
      }
    ],
    "recap": [
      "At a front desk, let the guest choose the language: start in the language of the room and answer in Hindi only if he begins in it.",
      "Greet with नमस्ते and जी after a first name, and ask आपका नाम क्या है?",
      "Ask him to spell his name, read it back and match his ID. Never “fix” a name.",
      "Say names quietly, never say room numbers aloud, and hand off in a short written note."
    ],
    "words": [
      {
        "term": "नमस्ते (namaste)",
        "means": "hello; goodbye",
        "say": "nuh-muh-steh"
      },
      {
        "term": "जी (jī)",
        "means": "a word of respect after a name",
        "say": "jee"
      },
      {
        "term": "आइए (āiye)",
        "means": "please come in",
        "say": "aa-ee-yeh"
      },
      {
        "term": "फिर आइए (phir āiye)",
        "means": "please come again",
        "say": "fir aa-ee-yeh"
      },
      {
        "term": "आपका नाम क्या है? (āpkā nām kyā hai?)",
        "means": "what is your name?",
        "say": "aap-kaa naam kyaa hai"
      },
      {
        "term": "मेरा नाम … है (merā nām … hai)",
        "means": "my name is …",
        "say": "meh-raa naam … hai"
      },
      {
        "term": "ठीक है (ṭhīk hai)",
        "means": "okay",
        "say": "theek hai"
      },
      {
        "term": "धन्यवाद (dhanyavād)",
        "means": "thank you",
        "say": "dhun-yuh-vaad"
      },
      {
        "term": "कुमार (kumār)",
        "means": "Kumar, a common family name",
        "say": "koo-maar"
      }
    ],
    "homework": {
      "deed": "Write a four-line check-in script and say it aloud three times",
      "how": "1. Write a script in romanization: the greeting with जी, the question for the name, “thank you,” and “please come again.” 2. Add the English steps: ask for the spelling and read it back. 3. Say the whole thing aloud three times. 4. Role-play it with a friend or family member, taking turns at the desk. 5. Keep the script."
    }
  },
  {
    "id": "hind101-10",
    "title": "Names on forms: Devanagari and Roman side by side",
    "minutes": 13,
    "goals": [
      "Write a name in Devanagari and in Roman letters",
      "Build a two-column sign-in list in a spreadsheet",
      "Treat names as private data"
    ],
    "steps": [
      {
        "say": "Second case: a community center runs a free Hindi conversation club. You volunteer, and you keep the sign-in sheet.",
        "board": {
          "title": "Case: the sign-in sheet",
          "lines": [
            "A Hindi conversation club meets weekly",
            "You keep the sign-in sheet on a laptop",
            "Column A: name in Devanagari",
            "Column B: name in Roman letters"
          ]
        }
      },
      {
        "say": "Why two columns? The Roman column lets everyone read it and search it. The Devanagari column shows the name as the person writes it at home."
      },
      {
        "say": "A spreadsheet like Google Sheets or Excel does this easily. One row per person. One column per fact. Keep it plain.",
        "board": {
          "title": "A plain sign-in sheet",
          "lines": [
            "Row 1: headings",
            "A: नाम (Devanagari)",
            "B: Name (Roman letters)",
            "C: How to say it",
            "D: Date"
          ]
        }
      },
      {
        "phrase": {
          "text": "मीना",
          "say": "Mīnā · mee-naa",
          "means": "Meena (a name)"
        }
      },
      {
        "phrase": {
          "text": "किरण",
          "say": "Kiran · ki-run",
          "means": "Kiran (a name)"
        }
      },
      {
        "say": "You can already read these names. The last a of किरण drops, so it is kiran. Notice मीना ends in ā, so it keeps its sound."
      },
      {
        "speak": {
          "text": "मीना",
          "say": "Mīnā · mee-naa",
          "means": "Meena (a name)"
        }
      },
      {
        "speak": {
          "text": "किरण",
          "say": "Kiran · ki-run",
          "means": "Kiran (a name)"
        }
      },
      {
        "say": "Here is the trap. One Hindi name has many Roman spellings. मीना can be Meena or Mina. सीता can be Sita or Seeta. There is no single correct one.",
        "board": {
          "title": "One name, many spellings",
          "lines": [
            "मीना   Meena  or  Mina",
            "सीता   Sita  or  Seeta",
            "गीता   Geeta  or  Gita",
            "The person decides",
            "You ask, then copy"
          ]
        }
      },
      {
        "phrase": {
          "text": "सीता",
          "say": "Sītā · see-taa",
          "means": "Sita (a name)"
        }
      },
      {
        "say": "So you never decide. You ask: आप अपना नाम कैसे लिखते हैं? “How do you write your name?” Then you copy what he or she says."
      },
      {
        "phrase": {
          "text": "आप अपना नाम कैसे लिखते हैं?",
          "say": "āp apnā nām kaise likhte haiṅ? · aap up-naa naam kai-seh likh-teh hai(n)",
          "means": "How do you write your name?"
        }
      },
      {
        "speak": {
          "text": "आप अपना नाम कैसे लिखते हैं?",
          "say": "āp apnā nām kaise likhte haiṅ? · aap up-naa naam kai-seh likh-teh hai(n)",
          "means": "How do you write your name?"
        }
      },
      {
        "check": {
          "ask": "A member’s name is मीना and she writes it “Mina” on her badge. What goes in column B?",
          "replies": [
            "Meena, since it is more common",
            "Mina, because that is how she writes it",
            "Meenaa",
            "Leave it empty"
          ],
          "right": 1,
          "why": "The person decides. Copy her own spelling. “More common” is your opinion, and it is her name."
        }
      },
      {
        "say": "On an official form, such as a visa, a bank account or a school record, use the spelling on the passport or ID. Systems match exact letters."
      },
      {
        "say": "Now privacy. A sign-in sheet holds real people’s names. Collect only what you need. Keep the file private. Do not post it, and do not email it around.",
        "board": {
          "title": "Names are private data",
          "lines": [
            "Collect only what you need",
            "Keep the sheet in one safe place",
            "Share only with the people who run the club",
            "Never post it or put it in a group chat",
            "Ask before using anyone’s name anywhere else"
          ]
        }
      },
      {
        "check": {
          "ask": "A volunteer wants to post the sign-in names on the club’s public page. What is the best answer?",
          "replies": [
            "Yes, names are public anyway",
            "Ask each member first, and post only those who agree",
            "Post the first names only",
            "Post it after a week"
          ],
          "right": 1,
          "why": "People should decide where their name appears. Ask first. Even first names can identify someone."
        }
      },
      {
        "say": "A tidy habit: date every row. Then, if someone asks you to remove their name, you can find the row and delete it at once."
      },
      {
        "say": "Most modern computers show Devanagari without any setup, so your sheet will display the Hindi column just fine."
      },
      {
        "lab": {
          "title": "Names at the writing slates",
          "at": 1,
          "intro": "Come to the writing slates. Meenu has a stack of sign-in cards. Match each Devanagari name to its Roman spelling.",
          "steps": [
            {
              "do": "Read the first card",
              "see": "It says कमल. Four steps: ka-ma-l, last a dropped. Kamal."
            },
            {
              "do": "Write it in Roman letters",
              "ask": "Which spelling is right for कमल?",
              "replies": [
                "Kamala",
                "Kamal",
                "Kamlal"
              ],
              "right": 1,
              "why": "The last a of a word is dropped. कमल is Kamal, as in the word for lotus."
            },
            {
              "do": "Read the second card",
              "see": "It says गीता. Meenu says it can be Geeta or Gita. “Ask the person,” she says."
            },
            {
              "do": "Decide what to write",
              "ask": "What do you do when a name has two spellings?",
              "replies": [
                "Pick the easiest",
                "Ask the person and copy theirs",
                "Write both and guess"
              ],
              "right": 1,
              "why": "Only the person knows how she writes her name. Ask, copy and move on."
            }
          ],
          "record": "Add two names you can read to a sample row of your own sheet.",
          "after": "Two scripts, one list, and everyone’s own spelling respected."
        }
      },
      {
        "solve": {
          "title": "Read a name",
          "prompt": "Type the Roman spelling, in plain letters, of the name किरण.",
          "answer": "kiran",
          "accept": [
            "Kiran",
            "kiraṇ"
          ],
          "hints": [
            "Three letters: कि, र, ण.",
            "The last a is dropped.",
            "ki + ra + ṇ, with ṇ said like n."
          ],
          "solution": "कि is ki, र is ra, ण is ṇ with its a dropped. Together: kiran.",
          "after": "Right. ण is the curled n, and plain n is a fair way to type it."
        }
      },
      {
        "say": "To a woman it is लिखती हैं, likhtī haiṅ (gender: HIND 102). Same four steps from Practice. Names are just words, so the same method reads them."
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: my name is Kamal",
          "accept": [
            "मेरा नाम कमल है",
            "mera naam kamal hai",
            "mera nam kamal hai",
            "merā nām kamal hai"
          ],
          "hint": "mera naam …"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: How do you write your name?",
          "accept": [
            "आप अपना नाम कैसे लिखते हैं",
            "aap apna naam kaise likhte hain",
            "ap apna naam kaise likhte hain",
            "aap apna nam kaise likhte hain",
            "āp apnā nām kaise likhte haiṅ"
          ],
          "hint": "aap apna …"
        }
      },
      {
        "listen": {
          "text": "मीना",
          "ask": "Which name did she say?",
          "replies": [
            "Sita",
            "Meena",
            "Kiran"
          ],
          "right": 1,
          "why": "मीना is Meena, with a long ī and a final ā."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "explain": {
          "ask": "Explain why you ask people how they spell their name instead of picking a spelling for them.",
          "look": [
            "spell",
            "person",
            "ID",
            "respect",
            "system"
          ],
          "model": "A Hindi name can have several Roman spellings, and only the person knows which one is on his ID or which one he uses. A system matches exact letters, and a name is part of who someone is, so I ask and copy."
        }
      },
      {
        "say": "A name is the first word you learn about anyone. Now you know how to write it down well. Next, reading what is printed on things."
      }
    ],
    "recap": [
      "A two-column sheet keeps each name in Devanagari and in Roman letters, with the date and how to say it.",
      "One Hindi name has many Roman spellings. Ask the person and copy theirs, and for official forms match the ID.",
      "आप अपना नाम कैसे लिखते हैं? asks “How do you write your name?”",
      "Names are private data: collect little, keep the file safe and ask before sharing."
    ],
    "words": [
      {
        "term": "नाम (nām)",
        "means": "name",
        "say": "naam"
      },
      {
        "term": "कैसे (kaise)",
        "means": "how",
        "say": "kai-seh"
      },
      {
        "term": "अपना (apnā)",
        "means": "your own",
        "say": "up-naa"
      },
      {
        "term": "लिखते हैं (likhte haiṅ)",
        "means": "write (polite)",
        "say": "lik-teh hai(n)"
      },
      {
        "term": "मीना (Mīnā)",
        "means": "Meena, a woman’s name",
        "say": "mee-naa"
      },
      {
        "term": "सीता (Sītā)",
        "means": "Sita, a woman’s name",
        "say": "see-taa"
      },
      {
        "term": "गीता (Gītā)",
        "means": "Geeta, a woman’s name",
        "say": "gee-taa"
      },
      {
        "term": "किरण (Kiran)",
        "means": "Kiran, a name for either sex",
        "say": "ki-run"
      },
      {
        "term": "कमल (Kamal)",
        "means": "Kamal, a name; also lotus",
        "say": "kuh-mul"
      }
    ],
    "homework": {
      "deed": "Build a two-column name sheet with ten names in a spreadsheet",
      "how": "1. Open Google Sheets or Excel. 2. Make columns: Devanagari, Roman letters, How to say it. 3. Add ten names you can read from a Hindi page, such as book credits or a film cast list, using the spelling shown for each. 4. Use only public names, not people you know, unless they said yes. 5. Save the sheet and screenshot it.",
      "link": "https://sheets.google.com"
    }
  },
  {
    "id": "hind101-11",
    "title": "Reading labels and menus, safely",
    "minutes": 13,
    "goals": [
      "Read common pantry words on a label or menu board",
      "Know what a beginner reading can and cannot be trusted for",
      "Report a labeling problem in a short email"
    ],
    "steps": [
      {
        "say": "Third case: you stock shelves at a grocery that sells South Asian foods. Customers ask where things are, and tags sometimes land on the wrong shelf.",
        "board": {
          "title": "Case: the grocery aisle",
          "lines": [
            "You stock shelves in aisle 6",
            "Tags must match the products",
            "You can read the basic pantry words",
            "Your job: spot a mismatch and report it"
          ]
        }
      },
      {
        "say": "The pantry words you need are short, and you can read all of them already. Let’s read them as a clerk would, off a shelf tag."
      },
      {
        "say": "Customers will ask where the दाल is. You need no long answer: point, smile, say the word and walk them there."
      },
      {
        "say": "Here are the staples. Use the four steps and check yourself against the romanization.",
        "board": {
          "title": "Pantry words",
          "lines": [
            "चावल  chāval — rice",
            "दाल  dāl — lentils",
            "आटा  āṭā — flour",
            "नमक  namak — salt",
            "चीनी  chīnī — sugar"
          ]
        }
      },
      {
        "say": "Many of these words you met in Units 1 and 2: चाय, दूध, नमक, दाल. Reading speeds up as the same words come back."
      },
      {
        "phrase": {
          "text": "चावल",
          "say": "chāval · chaa-vul",
          "means": "Rice"
        }
      },
      {
        "phrase": {
          "text": "आटा",
          "say": "āṭā · aa-ṭaa",
          "means": "Flour"
        }
      },
      {
        "speak": {
          "text": "चावल",
          "say": "chāval · chaa-vul",
          "means": "Rice"
        }
      },
      {
        "speak": {
          "text": "आटा",
          "say": "āṭā · aa-ṭaa",
          "means": "Flour"
        }
      },
      {
        "say": "A few more, for the shelf with oils and sweeteners.",
        "board": {
          "title": "More pantry words",
          "lines": [
            "घी  ghī — clarified butter",
            "तेल  tel — oil",
            "शहद  shahad — honey",
            "चाय  chāy — tea",
            "दूध  dūdh — milk"
          ]
        }
      },
      {
        "say": "Ghee and oil are different things, and shoppers care. Read the whole tag, not just the first letter."
      },
      {
        "phrase": {
          "text": "घी",
          "say": "ghī · ghee",
          "means": "Ghee, clarified butter"
        }
      },
      {
        "phrase": {
          "text": "शहद",
          "say": "shahad · shuh-hud",
          "means": "Honey"
        }
      },
      {
        "speak": {
          "text": "शहद",
          "say": "shahad · shuh-hud",
          "means": "Honey"
        }
      },
      {
        "check": {
          "ask": "A tag says नमक but the bag on the shelf is sugar. What is the best next step?",
          "replies": [
            "Leave it, customers can read",
            "Fix the tag, and check the English label to be sure",
            "Move the sugar and hope",
            "Throw the tag away"
          ],
          "right": 1,
          "why": "The English label is the check. Move or fix the tag so the shelf matches the product."
        }
      },
      {
        "say": "Now the safety part. In the U.S., packaged food lists ingredients and major allergens in English. Your beginner Hindi is for finding things.",
        "board": {
          "title": "What your reading is for",
          "lines": [
            "Finding a shelf and checking a tag: yes",
            "Greeting a customer and naming a product: yes",
            "Allergies and ingredients: use the English label",
            "Medicine and doses: ask a pharmacist",
            "When unsure, say “let me check” and ask"
          ]
        }
      },
      {
        "check": {
          "ask": "A customer asks if a jar of sauce has peanuts. The label is in Hindi, and you can read only a few words. What do you do?",
          "replies": [
            "Guess from the pictures",
            "Read the English ingredient list or ask a manager",
            "Say it is probably fine",
            "Tell her to try a little"
          ],
          "right": 1,
          "why": "Allergies can be dangerous. Never rely on a beginner reading. Use the English list and ask someone who knows."
        }
      },
      {
        "lab": {
          "title": "Shelf tags at the writing slates",
          "at": 1,
          "intro": "Come to the writing slates. Meenu has laid out shelf tags and product pictures. Match each tag to its product.",
          "steps": [
            {
              "do": "Read the first tag",
              "see": "It says दाल. Da-l: dāl. There is a picture of yellow lentils next to it."
            },
            {
              "do": "Match it",
              "ask": "Which product goes under a दाल tag?",
              "replies": [
                "Lentils",
                "Rice",
                "Salt"
              ],
              "right": 0,
              "why": "दाल is lentils, dāl. Rice is चावल and salt is नमक."
            },
            {
              "do": "Read the second tag",
              "see": "It says नमक. Meenu points to the jar under it. Its English label says “Sugar.” Something is wrong."
            },
            {
              "do": "Find the mismatch",
              "ask": "What is the problem?",
              "replies": [
                "Sugar is under a salt tag",
                "Salt is under a sugar tag",
                "Nothing, they look the same"
              ],
              "right": 0,
              "why": "The jar under the नमक tag is sugar, so the tags must be swapped."
            }
          ],
          "record": "Write which two tags were swapped, and how you would report it.",
          "after": "You found a real shelf problem, and the report is next."
        }
      },
      {
        "say": "Tag problems are small, but they add up. A wrong tag can mean a wrong purchase for a customer who trusted it."
      },
      {
        "say": "Report the same shift. A mismatch found at four and reported at nine may already have gone home in someone’s basket."
      },
      {
        "say": "A good report is short. Say where, what was wrong, what you did and what the manager needs to decide. No drama, and no blame."
      },
      {
        "code": {
          "title": "Report the swapped tags",
          "kind": "write",
          "prompt": "Write a short email to your manager: in aisle 6 the tags for salt (namak) and sugar (chīnī) were swapped, you fixed them and checked the English labels.",
          "starter": "Hi boss, labels wrong.",
          "tests": [
            {
              "name": "Three to seven sentences",
              "sentences": [
                3,
                7
              ]
            },
            {
              "name": "About 35 to 120 words",
              "words": [
                35,
                120
              ]
            },
            {
              "name": "Names the tags",
              "uses": "(namak|salt)",
              "flags": "i"
            },
            {
              "name": "Says what you did",
              "uses": "(fixed|moved|swapped|corrected)",
              "flags": "i"
            },
            {
              "name": "Ends politely",
              "uses": "(thank|thanks)",
              "flags": "i"
            }
          ],
          "hints": [
            "Say where: aisle 6.",
            "Say what you fixed and how you checked: the English label.",
            "End with thanks."
          ],
          "solution": "Hi Dana, in aisle 6 the tags for namak and chini were swapped. The tag that says namak was on the sugar, and the chini tag was on the salt. I corrected both and checked each one against the English label on the bag. Please tell me if you want me to check the rest of the aisle. Thank you.",
          "review": "A short, calm email with the place, the problem, what was done and a polite close, written for a busy manager.",
          "after": "That email is something a manager can read in ten seconds and act on."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: rice",
          "accept": [
            "चावल",
            "chawal",
            "chaaval",
            "chāval",
            "chaval"
          ],
          "hint": "cha…"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: This is not salt.",
          "accept": [
            "यह नमक नहीं है",
            "yah namak nahin hai",
            "yeh namak nahi hai",
            "ye namak nahin hai",
            "yah namak nahīṅ hai",
            "ye namak nahi hai"
          ],
          "hint": "yah … nahin hai"
        }
      },
      {
        "listen": {
          "text": "आटा",
          "ask": "Which product did she say?",
          "replies": [
            "Salt",
            "Flour",
            "Honey"
          ],
          "right": 1,
          "why": "आटा is flour, āṭā. Salt is नमक and honey is शहद."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the five pantry words you can read best, and one rule about when not to trust your reading.",
          "example": "चावल rice, दाल lentils, आटा flour, नमक salt, चीनी sugar. Allergies: use the English label"
        }
      },
      {
        "say": "Next case: typing and texting in Hindi, so your words can go out to a real person."
      }
    ],
    "recap": [
      "Pantry words you can read: चावल, दाल, आटा, नमक, चीनी, घी, तेल, शहद, चाय, दूध.",
      "A beginner reading is for finding shelves and checking tags, not for allergies, ingredients or medicine.",
      "For safety use the English label and ask someone who knows.",
      "A good report says where, what was wrong, what you did and what is needed, in a few calm sentences."
    ],
    "words": [
      {
        "term": "चावल (chāval)",
        "means": "rice",
        "say": "chaa-vul"
      },
      {
        "term": "दाल (dāl)",
        "means": "lentils",
        "say": "daal"
      },
      {
        "term": "आटा (āṭā)",
        "means": "flour",
        "say": "aa-ṭaa"
      },
      {
        "term": "नमक (namak)",
        "means": "salt",
        "say": "nuh-muk"
      },
      {
        "term": "चीनी (chīnī)",
        "means": "sugar",
        "say": "chee-nee"
      },
      {
        "term": "घी (ghī)",
        "means": "ghee, clarified butter",
        "say": "ghee"
      },
      {
        "term": "तेल (tel)",
        "means": "oil",
        "say": "tel"
      },
      {
        "term": "शहद (shahad)",
        "means": "honey",
        "say": "shuh-hud"
      },
      {
        "term": "चाय (chāy)",
        "means": "tea",
        "say": "chaay"
      },
      {
        "term": "दूध (dūdh)",
        "means": "milk",
        "say": "doodh"
      }
    ],
    "homework": {
      "deed": "Photograph five Hindi labels or menu items and read them in a table",
      "how": "1. At a store, a restaurant menu, or online, find five items with Hindi words you can read. 2. Take a photo or screenshot of each. 3. In a table, write the Hindi, your romanization and the meaning. 4. Check the meaning on the English part of the label. 5. Do not use your reading to decide anything about allergies or medicine."
    }
  },
  {
    "id": "hind101-12",
    "title": "Typing and texting in Hindi",
    "minutes": 13,
    "goals": [
      "Set up a Hindi keyboard on a phone or computer",
      "Write a short, polite message in Roman letters or Devanagari",
      "Check machine help carefully before sending"
    ],
    "steps": [
      {
        "say": "Last case in this unit. A coworker named Neeraj has been helping you with Hindi. You want to thank him, in Hindi, in a message.",
        "board": {
          "title": "Case: a message to Neeraj",
          "lines": [
            "Neeraj helps you practice Hindi at work",
            "You want to say hello and thank him",
            "You need a keyboard that types Hindi",
            "And a message you checked before sending"
          ]
        }
      },
      {
        "say": "Two ways to type Hindi. You can use Roman letters, like “namaste,” which most Hindi speakers do when they text. Or you can type real Devanagari."
      },
      {
        "say": "Add a Hindi keyboard in your phone or computer settings. Menus change, so search “add Hindi keyboard” for your device.",
        "board": {
          "title": "Add a Hindi keyboard",
          "lines": [
            "Phone: Settings, find Keyboard, add Hindi",
            "Computer: Settings, find Language, add Hindi",
            "Pick a “transliteration” or “phonetic” layout",
            "Type namaste in Roman, get नमस्ते",
            "Switch back with the globe or language key"
          ]
        }
      },
      {
        "say": "Your phone may suggest words as you type. Read each suggestion before you tap it, because a wrong one is easy to accept."
      },
      {
        "say": "A transliteration keyboard is the easy start: type the sounds in Roman letters and it offers the Devanagari word."
      },
      {
        "phrase": {
          "text": "नमस्ते नीरज जी।",
          "say": "namaste Nīraj jī · nuh-muh-steh nee-ruj jee",
          "means": "Hello, Mr. Neeraj."
        }
      },
      {
        "phrase": {
          "text": "आप कैसे हैं?",
          "say": "āp kaise haiṅ? · aap kai-seh hai(n)",
          "means": "How are you? (polite)"
        }
      },
      {
        "phrase": {
          "text": "धन्यवाद।",
          "say": "dhanyavād · dhun-yuh-vaad",
          "means": "Thank you."
        }
      },
      {
        "phrase": {
          "text": "फिर मिलेंगे।",
          "say": "phir milenge · fir mi-len-geh",
          "means": "See you again."
        }
      },
      {
        "speak": {
          "text": "नमस्ते नीरज जी।",
          "say": "namaste Nīraj jī · nuh-muh-steh nee-ruj jee",
          "means": "Hello, Mr. Neeraj."
        }
      },
      {
        "speak": {
          "text": "आप कैसे हैं?",
          "say": "āp kaise haiṅ? · aap kai-seh hai(n)",
          "means": "How are you? (polite)"
        }
      },
      {
        "speak": {
          "text": "धन्यवाद।",
          "say": "dhanyavād · dhun-yuh-vaad",
          "means": "Thank you."
        }
      },
      {
        "say": "Notice the tone. Even in a text to a friendly coworker, आप and जी keep it respectful. You can relax later, when he asks you to."
      },
      {
        "check": {
          "ask": "You text a coworker who is older than you. Which opening is the safer choice?",
          "replies": [
            "नमस्ते नीरज जी।",
            "अरे नीरज!",
            "क्या है?",
            "नहीं।"
          ],
          "right": 0,
          "why": "नमस्ते plus जी is respectful and safe. Casual forms are for when the other person invites them."
        }
      },
      {
        "say": "Translation apps are fine for single words. They are weak at tone, names and politeness, so check before you send.",
        "board": {
          "title": "Using machine help",
          "lines": [
            "Good for: looking up single words",
            "Weak at: tone, names, politeness",
            "Never paste a long translation unchecked",
            "Ask a Hindi speaker to read it first",
            "Say thanks when they do"
          ]
        }
      },
      {
        "check": {
          "ask": "A translation app gives you a long Hindi paragraph for a message to a boss. What do you do?",
          "replies": [
            "Send it, since apps are accurate",
            "Ask a Hindi speaker to check it, or write a shorter message you understand",
            "Add more sentences",
            "Send it in capital letters"
          ],
          "right": 1,
          "why": "You are responsible for what you send. Keep it short, in words you understand, and get a person to check."
        }
      },
      {
        "lab": {
          "title": "Typing Hindi at the writing slates",
          "at": 1,
          "intro": "Come to the writing slates. Meenu has set up a practice keyboard. Type the sounds and see the letters appear.",
          "steps": [
            {
              "do": "Type “namaste”",
              "see": "The keyboard offers नमस्ते. You tap it, and the word appears with its line across the top."
            },
            {
              "do": "Type “kaise”",
              "ask": "Which word do you expect the keyboard to offer?",
              "replies": [
                "कैसे",
                "क्या",
                "काम"
              ],
              "right": 0,
              "why": "kaise is कैसे, “how.” क्या is kyā and काम is kām."
            },
            {
              "do": "Type your own name",
              "see": "The keyboard shows several spellings. Meenu says to tap the one that matches how you want it written."
            },
            {
              "do": "Check before sending",
              "ask": "What do you do with a new message before you send it?",
              "replies": [
                "Read it aloud and check each word",
                "Send it at once",
                "Delete the greeting"
              ],
              "right": 0,
              "why": "Reading it aloud catches wrong letters and missing signs, and costs ten seconds."
            }
          ],
          "record": "Type your name and one greeting in Devanagari. What was the hardest part?",
          "after": "You can now write Hindi on a screen, and that is a real step."
        }
      },
      {
        "say": "Neeraj may reply in Devanagari. You can read most of it with your four steps, and you can ask him to slow down."
      },
      {
        "say": "If he uses a word you do not know, copy it into your word list and look it up later. That is how vocabulary grows.",
        "board": {
          "title": "Your message toolkit",
          "lines": [
            "नमस्ते जी।   Hello, with respect.",
            "आप कैसे हैं?   How are you?",
            "मेरा नाम … है।   My name is …",
            "धन्यवाद।   Thank you.",
            "फिर मिलेंगे।   See you again."
          ]
        }
      },
      {
        "say": "Do not fear small mistakes in a friendly message. People who help learners are glad that you tried."
      },
      {
        "say": "A last tip: it is fine to send Roman letters at first. Many Hindi speakers text that way. Write each word carefully and keep sentences short."
      },
      {
        "code": {
          "title": "Write the message to Neeraj",
          "kind": "write",
          "prompt": "In Roman letters, write a short message to your coworker Neeraj: a greeting with ji, how are you, your name, and thanks.",
          "starter": "Namaste Neeraj ji!",
          "tests": [
            {
              "name": "Three to six sentences",
              "sentences": [
                3,
                6
              ]
            },
            {
              "name": "Greets with namaste",
              "uses": "namaste",
              "flags": "i"
            },
            {
              "name": "Asks aap kaise hain",
              "uses": "aap kaise",
              "flags": "i"
            },
            {
              "name": "Says mera naam",
              "uses": "mera naam",
              "flags": "i"
            },
            {
              "name": "Says thank you",
              "uses": "(dhanyavad|dhanyavaad|shukriya|thank)",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with Namaste Neeraj ji.",
            "Ask Aap kaise hain?",
            "Say Mera naam … hai, and end with thanks."
          ],
          "solution": "Namaste Neeraj ji! Aap kaise hain? Mera naam Sam hai. Aapse milkar khushi hui. Dhanyavad!",
          "review": "A short, polite message using aap and ji, with a greeting, a question, his own name and thanks.",
          "after": "That message is ready to send, once you check each word."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Hello, Mr. Neeraj.",
          "accept": [
            "नमस्ते नीरज जी",
            "namaste neeraj ji",
            "namaste neeraj jee",
            "namaste Nīraj jī"
          ],
          "hint": "namaste …"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: How are you? (polite)",
          "accept": [
            "आप कैसे हैं",
            "aap kaise hain",
            "ap kaise hain",
            "aap kaise hai",
            "āp kaise haiṅ"
          ],
          "hint": "aap kaise …"
        }
      },
      {
        "listen": {
          "text": "धन्यवाद",
          "ask": "What did she say?",
          "replies": [
            "Hello",
            "Thank you",
            "Okay"
          ],
          "right": 1,
          "why": "धन्यवाद is “thank you.” Hello is नमस्ते and okay is ठीक है."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the steps for sending a Hindi message you checked: keyboard, write, read aloud, send.",
          "example": "add a Hindi keyboard; type in short sentences; read aloud and check; ask a speaker; send"
        }
      },
      {
        "say": "That is Unit 3. You can greet, take a name, read a label and send a message. Next, you build something of your own."
      }
    ],
    "recap": [
      "You can type Hindi with Roman letters, or add a Hindi transliteration keyboard that offers Devanagari.",
      "Keep messages short and respectful with आप and जी until someone invites you to relax.",
      "Machine help is for single words. Check anything longer with a Hindi speaker before sending.",
      "Read your message aloud before you send it, and check every letter and sign."
    ],
    "words": [
      {
        "term": "नमस्ते जी (namaste jī)",
        "means": "hello, with respect",
        "say": "nuh-muh-steh jee"
      },
      {
        "term": "आप कैसे हैं? (āp kaise haiṅ?)",
        "means": "how are you? (polite)",
        "say": "aap kai-seh hai(n)"
      },
      {
        "term": "कैसे (kaise)",
        "means": "how",
        "say": "kai-seh"
      },
      {
        "term": "धन्यवाद (dhanyavād)",
        "means": "thank you",
        "say": "dhun-yuh-vaad"
      },
      {
        "term": "आपसे मिलकर खुशी हुई (āpse milkar khushī huī)",
        "means": "nice to meet you",
        "say": "aap-seh mil-kar khoo-shee hoo-ee"
      },
      {
        "term": "नीरज (Nīraj)",
        "means": "Neeraj, a man’s name",
        "say": "nee-ruj"
      },
      {
        "term": "फिर मिलेंगे (phir milenge)",
        "means": "see you again",
        "say": "fir mi-len-geh"
      },
      {
        "term": "ठीक है (ṭhīk hai)",
        "means": "okay",
        "say": "theek hai"
      }
    ],
    "homework": {
      "deed": "Add a Hindi keyboard and send one checked message to a real person",
      "how": "1. Add a Hindi keyboard to your phone or computer. 2. Type नमस्ते and your name to test it. 3. Write a short message with a greeting, how are you, your name and thanks. 4. Read it aloud, then ask a Hindi speaker, or a classmate in a language group, to check it. 5. Send it and keep a screenshot.",
      "link": "https://translate.google.com"
    }
  },
  {
    "id": "hind101-13",
    "title": "Project, step 1: plan your Hindi starter kit",
    "minutes": 13,
    "goals": [
      "Name the three parts of the project and what “done” means",
      "Choose twenty words for your card deck",
      "Plan four short sittings"
    ],
    "steps": [
      {
        "say": "Welcome to Unit 4. For four lessons you build one thing and keep it: your Hindi starter kit. Today you plan it.",
        "board": {
          "title": "The project: a Hindi starter kit",
          "lines": [
            "1  A one-page chart of the 43 basic letters",
            "2  A deck of twenty word cards",
            "3  A one-minute spoken introduction",
            "Four sittings: plan, make, check, show"
          ]
        }
      },
      {
        "say": "Why a project? Because a class gives you information, and a project gives you something that exists. You can show it, use it and improve it."
      },
      {
        "say": "Keep it small on purpose. Small projects get finished, and finishing is the skill we are practicing here."
      },
      {
        "say": "Part one is the chart: ten vowels, and the thirty-three consonants in their grid. One page, in your own handwriting, that you can hang on a wall."
      },
      {
        "say": "Part two is the deck. Twenty cards, one word each: Devanagari on the front, and on the back the sound, the meaning and a small sketch if you like."
      },
      {
        "say": "Part three is a recording, about a minute long: you greet, say your name, ask how someone is, and say thanks. That is your Unit 1 on tape.",
        "board": {
          "title": "The recording script",
          "lines": [
            "नमस्ते।",
            "मेरा नाम … है।",
            "आप कैसे हैं?",
            "धन्यवाद। फिर मिलेंगे।",
            "About one minute, said slowly"
          ]
        }
      },
      {
        "phrase": {
          "text": "नमस्ते।",
          "say": "namaste · nuh-muh-steh",
          "means": "Hello."
        }
      },
      {
        "phrase": {
          "text": "मेरा नाम अनु है।",
          "say": "merā nām Anu hai · meh-raa naam uh-nu hai",
          "means": "My name is Anu."
        }
      },
      {
        "speak": {
          "text": "नमस्ते।",
          "say": "namaste · nuh-muh-steh",
          "means": "Hello."
        }
      },
      {
        "speak": {
          "text": "मेरा नाम अनु है।",
          "say": "merā nām Anu hai · meh-raa naam uh-nu hai",
          "means": "My name is Anu."
        }
      },
      {
        "say": "The key planning step: say what “done” means, in numbers. “I studied a lot” is not a finish line. “I read 18 of 20 cards” is.",
        "board": {
          "title": "What “done” looks like",
          "lines": [
            "Chart: all 43 letters, neat, on one page",
            "Deck: 20 cards, each with sound and meaning",
            "Test: I read 18 of 20 cards from memory",
            "Recording: under one minute, no pauses over 3 seconds",
            "Shown to one real person"
          ]
        }
      },
      {
        "check": {
          "ask": "Which “done” is measurable?",
          "replies": [
            "I feel ready",
            "I studied for an hour",
            "I read 18 of my 20 cards without looking",
            "I tried my best"
          ],
          "right": 2,
          "why": "A measurable finish line can be counted and checked by someone else: 18 of 20 cards read cold."
        }
      },
      {
        "say": "Choose twenty words you already know, in three groups: five greetings, eight foods and seven things.",
        "board": {
          "title": "Twenty words, three groups",
          "lines": [
            "Greetings (5): नमस्ते, धन्यवाद, जी, आइए, ठीक है",
            "Food (8): चाय, दूध, चावल, दाल, आटा, नमक, चीनी, सेब",
            "Things (7): घर, फल, फूल, किताब, नाम, काम, पानी",
            "All from Units 1 to 3",
            "Swap in words you like better"
          ]
        }
      },
      {
        "phrase": {
          "text": "यह क्या है?",
          "say": "yah kyā hai? · yeh kyaa hai",
          "means": "What is this?"
        }
      },
      {
        "phrase": {
          "text": "यह चाय है।",
          "say": "yah chāy hai · yeh chaay hai",
          "means": "This is tea."
        }
      },
      {
        "speak": {
          "text": "यह चाय है।",
          "say": "yah chāy hai · yeh chaay hai",
          "means": "This is tea."
        }
      },
      {
        "say": "You are not starting from nothing: the words, the checks and the habits of Units 1 to 3 are your toolbox."
      },
      {
        "say": "Materials are cheap. Paper and a pen, ten or twenty index cards or cut paper, and your phone’s voice recorder. A free flashcard app is optional."
      },
      {
        "check": {
          "ask": "You have four short sittings of about 30 minutes. How do you split the project?",
          "replies": [
            "All in one long night",
            "Plan, make, check, show, one step per sitting",
            "Record first, then chart",
            "Skip the check"
          ],
          "right": 1,
          "why": "Short, spaced sittings work better than one night, and each step has a clear job: plan, make, check, show."
        }
      },
      {
        "say": "Plan the dates now. Put the four sittings in your calendar, and say what you will have finished at the end of each one."
      },
      {
        "solve": {
          "title": "Plan the deck",
          "prompt": "You will make 20 cards and learn 5 new cards each day. How many days will it take to learn them all?",
          "answer": 4,
          "unit": "days",
          "hints": [
            "20 cards, 5 each day.",
            "Divide 20 by 5."
          ],
          "solution": "20 cards ÷ 5 a day = 4 days.",
          "after": "Four days is the same as four sittings. The plan fits."
        }
      },
      {
        "code": {
          "title": "Write your project plan",
          "kind": "write",
          "prompt": "Write your plan in four or more sentences: the three parts, what done means in numbers, and when your four sittings are.",
          "starter": "I will make a Hindi kit.",
          "tests": [
            {
              "name": "Four to eight sentences",
              "sentences": [
                4,
                8
              ]
            },
            {
              "name": "About 45 to 140 words",
              "words": [
                45,
                140
              ]
            },
            {
              "name": "Names the parts (chart, cards, recording)",
              "uses": "chart",
              "flags": "i"
            },
            {
              "name": "Mentions the deck",
              "uses": "(cards|deck)",
              "flags": "i"
            },
            {
              "name": "Mentions the recording",
              "uses": "(record|recording)",
              "flags": "i"
            },
            {
              "name": "Says when",
              "uses": "(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|today|week)",
              "flags": "i"
            }
          ],
          "hints": [
            "Name all three parts.",
            "Say what done is in numbers.",
            "Give four days."
          ],
          "solution": "I will make a one-page chart of every Devanagari letter, a deck of twenty word cards, and a one-minute recording of my introduction. Done means all 43 letters on the chart and 18 of 20 cards read from memory. The recording must be under one minute. My four sittings are Monday, Wednesday, Friday and Sunday for thirty minutes each. On Sunday I will show it to my sister.",
          "review": "A concrete plan with all three parts, a measurable finish line and four dated sittings.",
          "after": "A plan with numbers and dates is the first half of finishing."
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Hello.",
          "accept": [
            "नमस्ते",
            "namaste",
            "namaskar",
            "namaskaar"
          ],
          "hint": "nama…"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: This is tea.",
          "accept": [
            "यह चाय है",
            "yah chai hai",
            "yeh chai hai",
            "ye chai hai",
            "yah chāy hai",
            "yeh chaay hai",
            "ye chaay hai"
          ],
          "hint": "yah … hai"
        }
      },
      {
        "listen": {
          "text": "यह क्या है?",
          "ask": "What did she ask?",
          "replies": [
            "What is this?",
            "What is your name?",
            "How are you?"
          ],
          "right": 0,
          "why": "यह क्या है? is “What is this?” It is the question you use to build your word list."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write your twenty words, three groups, and one thing that “done” means in numbers.",
          "example": "greetings 5, food 8, things 7; 18 of 20 cards read from memory"
        }
      },
      {
        "say": "That is the plan. Put the four sittings in your calendar. Next lesson you build the chart and the cards."
      }
    ],
    "recap": [
      "The project has three parts: a one-page chart, a deck of twenty word cards and a one-minute recording.",
      "Define “done” in numbers you can check, such as 18 of 20 cards read from memory.",
      "Choose the twenty words from Units 1 to 3: five greetings, eight foods and seven things.",
      "Four short sittings, put in a calendar, beat one long night."
    ],
    "words": [
      {
        "term": "नमस्ते (namaste)",
        "means": "hello; goodbye",
        "say": "nuh-muh-steh"
      },
      {
        "term": "मेरा नाम … है (merā nām … hai)",
        "means": "my name is …",
        "say": "meh-raa naam … hai"
      },
      {
        "term": "यह क्या है? (yah kyā hai?)",
        "means": "what is this?",
        "say": "yeh kyaa hai"
      },
      {
        "term": "यह चाय है (yah chāy hai)",
        "means": "this is tea",
        "say": "yeh chaay hai"
      },
      {
        "term": "घर (ghar)",
        "means": "house; home",
        "say": "ghur"
      },
      {
        "term": "पानी (pānī)",
        "means": "water",
        "say": "paa-nee"
      },
      {
        "term": "किताब (kitāb)",
        "means": "book",
        "say": "ki-taab"
      },
      {
        "term": "फूल (phūl)",
        "means": "flower",
        "say": "phool"
      },
      {
        "term": "धन्यवाद (dhanyavād)",
        "means": "thank you",
        "say": "dhun-yuh-vaad"
      }
    ],
    "homework": {
      "deed": "Write your kit plan, choose twenty words and book four sittings",
      "how": "1. Write the three parts of the project in your own words. 2. Write what “done” means, with at least two numbers. 3. List your twenty words in the three groups, in Devanagari with romanization. 4. Put four sittings of 30 minutes in your phone or paper calendar. 5. Take a photo of your plan."
    }
  },
  {
    "id": "hind101-14",
    "title": "Project, step 2: make the chart and the cards",
    "minutes": 13,
    "goals": [
      "Lay out a one-page letter chart",
      "Make word cards that are quick to test",
      "Record a clear one-minute introduction"
    ],
    "steps": [
      {
        "say": "Sitting two. Today you make things: the chart, the cards and the recording. Keep your plan beside you, and work in that order.",
        "board": {
          "title": "Today’s three jobs",
          "lines": [
            "1  The chart: 43 letters on one page",
            "2  The cards: 20, quick to test",
            "3  The recording: about one minute",
            "Pen, paper and phone",
            "Neat is better than fancy"
          ]
        }
      },
      {
        "say": "The chart first. Row one: the ten vowels. Then the grid, five rows of five consonants. Then the last eight consonants on a row of their own.",
        "board": {
          "title": "Chart layout",
          "lines": [
            "Row 1: अ आ इ ई उ ऊ ए ऐ ओ औ",
            "Rows 2 to 6: क-row, च-row, ट-row, त-row, प-row",
            "Row 7: य र ल व श ष स ह",
            "Under each letter: its sound in Roman",
            "Line across the top of each, drawn last"
          ]
        }
      },
      {
        "say": "Write the letter big enough to see from a step away. Put its sound underneath in pencil, so you can check your own work and rub out a mistake."
      },
      {
        "say": "If a letter comes out wrong, do not scribble it out. Cross it lightly, write it again beside it and learn from the difference."
      },
      {
        "say": "Draw the line across the top of each letter last, as you learned. A ruler is fine. Steady is more useful than pretty."
      },
      {
        "check": {
          "ask": "You are writing the chart and you reach the grid. In what order do the five consonants of the first row go?",
          "replies": [
            "क ख ग घ ङ",
            "क ग ख ङ घ",
            "ख क घ ग ङ",
            "ङ घ ग ख क"
          ],
          "right": 0,
          "why": "The first row runs क ख ग घ ङ: plain, puffed, voiced, voiced-puffed, nasal. The same pattern repeats in every row."
        }
      },
      {
        "phrase": {
          "text": "क ख ग घ",
          "say": "ka kha ga gha · kuh khuh guh ghuh",
          "means": "The first four letters of the grid"
        }
      },
      {
        "speak": {
          "text": "क ख ग घ",
          "say": "ka kha ga gha · kuh khuh guh ghuh",
          "means": "The first four letters of the grid"
        }
      },
      {
        "say": "Now the cards. A good card is quick to test: one word on the front, and on the back the sound, the meaning and, if you can, a tiny sketch.",
        "board": {
          "title": "A good card",
          "lines": [
            "Front: the word in Devanagari",
            "Back: sound, meaning, small sketch",
            "One word per card",
            "Big handwriting",
            "Say it aloud before you flip"
          ]
        }
      },
      {
        "say": "Sketches help memory: a tiny cup for चाय, a tiny book for किताब. Bad drawings work just as well as good ones."
      },
      {
        "phrase": {
          "text": "चावल",
          "say": "chāval · chaa-vul",
          "means": "Rice"
        }
      },
      {
        "phrase": {
          "text": "किताब",
          "say": "kitāb · ki-taab",
          "means": "Book"
        }
      },
      {
        "speak": {
          "text": "किताब",
          "say": "kitāb · ki-taab",
          "means": "Book"
        }
      },
      {
        "say": "Make all twenty now, even if they are rough. A rough card you can test tonight is worth more than a perfect card you finish next week."
      },
      {
        "solve": {
          "title": "Count the chart",
          "prompt": "Your chart has the 10 vowels, the 5 by 5 grid of consonants and 8 more consonants. How many letters in all?",
          "answer": 43,
          "unit": "letters",
          "hints": [
            "The grid has 5 rows of 5.",
            "25 plus 8 gives the consonants.",
            "Add the 10 vowels."
          ],
          "solution": "Grid: 5 × 5 = 25. Plus 8 more consonants = 33. Plus 10 vowels = 43 letters.",
          "after": "Forty-three. If your page has fewer, you know what is missing."
        }
      },
      {
        "lab": {
          "title": "Lay out the chart at the writing slates",
          "at": 1,
          "intro": "Come to the writing slates. Meenu has a blank sheet and a ruler. Plan your chart before you ink it.",
          "steps": [
            {
              "do": "Rule seven rows lightly in pencil",
              "see": "Meenu nods. “Rows keep your letters level, so the line across the top will be straight.”"
            },
            {
              "do": "Write the first grid row",
              "ask": "Which letters belong to the first grid row?",
              "replies": [
                "क ख ग घ ङ",
                "च छ ज झ ञ",
                "प फ ब भ म"
              ],
              "right": 0,
              "why": "The first row is क ख ग घ ङ, from the throat. च-row is the palate and प-row is the lips."
            },
            {
              "do": "Check the curled-tongue row",
              "ask": "Which row has the curled-tongue letters?",
              "replies": [
                "ट ठ ड ढ ण",
                "त थ द ध न",
                "प फ ब भ म"
              ],
              "right": 0,
              "why": "The third row, ट ठ ड ढ ण, is the curled-tongue row. The next row, त थ द ध न, uses the teeth."
            },
            {
              "do": "Add the sound under each letter in pencil",
              "see": "The chart now teaches itself: each letter has its sound beneath it, and Meenu says you can ink it once every sound is right."
            }
          ],
          "record": "Which row of the grid took you longest to lay out, and why?",
          "after": "The page is laid out, and the hard part of a chart is the layout."
        }
      },
      {
        "say": "Last job, the recording. Find a quiet room. Hold the phone a hand’s width from your mouth. Say each line slowly, with a clear stop between them.",
        "board": {
          "title": "Recording tips",
          "lines": [
            "Quiet room, phone a hand away",
            "Say each line slowly",
            "Stop for a second between lines",
            "Listen back right away",
            "Record again if a word was unclear"
          ]
        }
      },
      {
        "phrase": {
          "text": "आप कैसे हैं?",
          "say": "āp kaise haiṅ? · aap kai-seh hai(n)",
          "means": "How are you? (polite)"
        }
      },
      {
        "speak": {
          "text": "आप कैसे हैं?",
          "say": "āp kaise haiṅ? · aap kai-seh hai(n)",
          "means": "How are you? (polite)"
        }
      },
      {
        "say": "Say the lines as you would to a person: warm, a little slower than normal, facing the phone."
      },
      {
        "check": {
          "ask": "Which is the best way to say your lines for a first recording?",
          "replies": [
            "Fast and mumbled",
            "As loud as possible",
            "Whispered under a blanket",
            "Slow and clear, with a stop between lines"
          ],
          "right": 3,
          "why": "A learner’s recording should be slow and clear. Stops between lines make each one easy to hear and to redo."
        }
      },
      {
        "say": "Do not aim for perfect on the first take. Do three takes, pick the best and note what you would fix. That is how everyone records."
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: book",
          "accept": [
            "किताब",
            "kitab",
            "kitaab",
            "kitāb"
          ],
          "hint": "ki…"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: My name is Anu.",
          "accept": [
            "मेरा नाम अनु है",
            "mera naam anu hai",
            "mera nam anu hai",
            "merā nām Anu hai"
          ],
          "hint": "mera naam …"
        }
      },
      {
        "listen": {
          "text": "चावल",
          "ask": "What did she say?",
          "replies": [
            "Flour",
            "Tea",
            "Rice"
          ],
          "right": 2,
          "why": "चावल is rice, chāval. Flour is आटा and tea is चाय."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write the three jobs you did today and one thing you would do better next time.",
          "example": "chart laid out; 20 cards made; recorded three takes. Next time: slower on the recording"
        }
      },
      {
        "say": "That was a lot of making. Next time you test it, and that is where it gets good."
      }
    ],
    "recap": [
      "A chart has the ten vowels, the five-by-five grid and the last eight consonants: 43 letters on one page.",
      "A good card has one word on the front and the sound, meaning and sketch on the back.",
      "Make all twenty cards now, rough but testable, and refine later.",
      "Record in a quiet room, slowly, with stops between lines, and listen back right away."
    ],
    "words": [
      {
        "term": "क ख ग घ (ka kha ga gha)",
        "means": "the first four letters of the grid",
        "say": "kuh khuh guh ghuh"
      },
      {
        "term": "चावल (chāval)",
        "means": "rice",
        "say": "chaa-vul"
      },
      {
        "term": "किताब (kitāb)",
        "means": "book",
        "say": "ki-taab"
      },
      {
        "term": "आप कैसे हैं? (āp kaise haiṅ?)",
        "means": "how are you?",
        "say": "aap kai-seh hai(n)"
      },
      {
        "term": "मेरा नाम … है (merā nām … hai)",
        "means": "my name is …",
        "say": "meh-raa naam … hai"
      },
      {
        "term": "नमस्ते (namaste)",
        "means": "hello; goodbye",
        "say": "nuh-muh-steh"
      },
      {
        "term": "फिर मिलेंगे (phir milenge)",
        "means": "see you again",
        "say": "fir mi-len-geh"
      },
      {
        "term": "धन्यवाद (dhanyavād)",
        "means": "thank you",
        "say": "dhun-yuh-vaad"
      }
    ],
    "homework": {
      "deed": "Make the chart, the twenty cards and a recording of your introduction",
      "how": "1. On one page, write the 10 vowels, the 25-letter grid and the last 8 consonants, with the sound under each. 2. Make twenty cards from your word list, with the word on the front and sound and meaning on the back. 3. Record yourself saying the five lines, three takes. 4. Pick the best take. 5. Photograph the chart and cards and save the recording."
    }
  },
  {
    "id": "hind101-15",
    "title": "Project, step 3: test it and improve it",
    "minutes": 13,
    "goals": [
      "Test yourself on the cards and score it honestly",
      "Find your most common mistake and fix it",
      "Ask a real person for feedback"
    ],
    "steps": [
      {
        "say": "Sitting three. A project is not finished when you stop making it. It is finished when you have tested it and fixed what did not work.",
        "board": {
          "title": "Test, then improve",
          "lines": [
            "1  Test the cards cold and keep a score",
            "2  Log each mistake and its type",
            "3  Fix the most common mistake",
            "4  Test again, spaced out",
            "5  Get feedback from a real person"
          ]
        }
      },
      {
        "say": "To test, shuffle the deck and read each front aloud. Do not peek. Sort the cards into two piles: right the first time, and not."
      },
      {
        "say": "A caution: include every card, not only the easy ones, or your score will lie to you."
      },
      {
        "say": "Then count. “Pretty good” is not a score. Seventeen of twenty is a score, and next week you can beat it."
      },
      {
        "solve": {
          "title": "Score your test",
          "prompt": "You read 17 of your 20 cards right the first time. What percent is that?",
          "answer": 85,
          "unit": "percent",
          "hints": [
            "17 divided by 20.",
            "17 ÷ 20 = 0.85."
          ],
          "solution": "17 ÷ 20 = 0.85, which is 85 percent.",
          "after": "Eighty-five percent. Your target was 90, so you are close."
        }
      },
      {
        "say": "Mistakes are data. A miss is the most useful card in the deck, because it shows exactly what to practice."
      },
      {
        "say": "Now look at the cards you missed. For each one, write down what kind of mistake it was. Most fall into the three slips you already know.",
        "board": {
          "title": "Mistake log",
          "lines": [
            "Card: चावल   I said: chāvala",
            "Type: read the last a",
            "Card: दूध   I said: dudh",
            "Type: short for long vowel",
            "Count the types, fix the biggest"
          ]
        }
      },
      {
        "say": "A word missed three times running is telling you something. Check its sound: maybe the romanization is wrong, or the word is hard for your mouth."
      },
      {
        "check": {
          "ask": "You miss six cards. Four are mistakes where you read the last a. Which fix comes first?",
          "replies": [
            "Redo the whole deck",
            "Practice the drop-the-last-a rule on those four words",
            "Throw out the cards",
            "Read faster"
          ],
          "right": 1,
          "why": "Fix the biggest pattern first. Four of six misses share one cause, so one rule fixes most of them."
        }
      },
      {
        "phrase": {
          "text": "यह ठीक है?",
          "say": "yah ṭhīk hai? · yeh theek hai",
          "means": "Is this okay?"
        }
      },
      {
        "speak": {
          "text": "यह ठीक है?",
          "say": "yah ṭhīk hai? · yeh theek hai",
          "means": "Is this okay?"
        }
      },
      {
        "say": "Space your tests: review misses the next day, then three days later, then a week later. Spread-out reviews last far longer than one long session.",
        "board": {
          "title": "Space your reviews",
          "lines": [
            "Day 1: test the whole deck",
            "Day 2: only the missed cards",
            "Day 4: missed cards again",
            "Day 8: the whole deck once more",
            "Always say each card aloud"
          ]
        }
      },
      {
        "lab": {
          "title": "Listen back at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. Professor Bhatnagar has a small speaker. Play your recording and check it like a coach.",
          "steps": [
            {
              "do": "Play your recording once without stopping",
              "see": "You hear your own voice. It sounds odd to every learner, and that is normal."
            },
            {
              "do": "Check the pace",
              "ask": "Which is the better pace for a learner’s recording?",
              "replies": [
                "As fast as you can",
                "Slow and clear, with a stop between lines",
                "Whispered"
              ],
              "right": 1,
              "why": "A learner’s recording should be slow and clear. Speed comes later, with practice."
            },
            {
              "do": "Listen for the last a",
              "ask": "Which word must end without an extra a?",
              "replies": [
                "नमक, namak",
                "आपका, āpkā",
                "जी, jī"
              ],
              "right": 0,
              "why": "नमक ends in a letter with no sign, so its last a drops: namak. आपका and जी end in vowel signs, which are said in full."
            },
            {
              "do": "Pick the line to redo",
              "see": "You mark the line “आप कैसे हैं?” where you stumbled. A second take is easy, since the phone is in your hand."
            }
          ],
          "record": "Write the one line you would record again, and why.",
          "after": "You listened like a coach, and that habit alone will make you better."
        }
      },
      {
        "say": "Write the date and your score on the back of the chart. In a month you can see how far you have come."
      },
      {
        "say": "Feedback from a real person is gold. If you know a Hindi speaker, ask politely, keep it small and thank them. Offer one question, not a whole lesson.",
        "board": {
          "title": "Asking for feedback",
          "lines": [
            "Ask nicely: नमस्ते जी, एक मिनट?",
            "Show one thing: a card, or ten seconds of audio",
            "Ask one question: “Is this clear?”",
            "Say धन्यवाद",
            "Never argue with their correction"
          ]
        }
      },
      {
        "phrase": {
          "text": "जी हाँ।",
          "say": "jī hāṅ · jee haa(n)",
          "means": "Yes (polite)."
        }
      },
      {
        "phrase": {
          "text": "जी नहीं।",
          "say": "jī nahīṅ · jee nuh-hee(n)",
          "means": "No (polite)."
        }
      },
      {
        "phrase": {
          "text": "धन्यवाद।",
          "say": "dhanyavād · dhun-yuh-vaad",
          "means": "Thank you."
        }
      },
      {
        "speak": {
          "text": "धन्यवाद।",
          "say": "dhanyavād · dhun-yuh-vaad",
          "means": "Thank you."
        }
      },
      {
        "speak": {
          "text": "जी हाँ।",
          "say": "jī hāṅ · jee haa(n)",
          "means": "Yes (polite)."
        }
      },
      {
        "check": {
          "ask": "A Hindi speaker corrects the way you say a word. What is the best reply?",
          "replies": [
            "Explain that your teacher said otherwise",
            "Say धन्यवाद, repeat it their way and note it down",
            "Ignore it",
            "Say you will never use that word"
          ],
          "right": 1,
          "why": "Take the correction, thank them and write it down. Native speakers are your best resource, and they are doing you a favor."
        }
      },
      {
        "say": "No Hindi speaker nearby? Use a free pronunciation site to compare your word with a recording. It is not the same as a person, but it is a start."
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Yes (polite).",
          "accept": [
            "जी हाँ",
            "ji haan",
            "jee haan",
            "ji haa",
            "jī hāṅ",
            "ji han"
          ],
          "hint": "ji …"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Is this okay?",
          "accept": [
            "यह ठीक है",
            "yah theek hai",
            "yeh theek hai",
            "ye theek hai",
            "yah ṭhīk hai",
            "yeh thik hai"
          ],
          "hint": "yah … hai"
        }
      },
      {
        "listen": {
          "text": "यह ठीक है?",
          "ask": "What did she ask?",
          "replies": [
            "Is this okay?",
            "What is this?",
            "Is this tea?"
          ],
          "right": 0,
          "why": "यह ठीक है? is “Is this okay?” asked with a rising voice, with no क्या."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "explain": {
          "ask": "Explain how you test your deck, log your mistakes and decide what to fix first.",
          "look": [
            "test",
            "score",
            "mistake",
            "log",
            "pattern",
            "fix"
          ],
          "model": "I read the cards aloud without looking and score them. I write each miss in a log with its type, count the types and fix the biggest pattern first. Then I retest the missed cards the next day and a few days after."
        }
      },
      {
        "say": "You now test like a professional learner. One more sitting: finish it and show it to someone."
      }
    ],
    "recap": [
      "Test cold and keep a number: 17 of 20 is a score you can beat.",
      "Log each miss by type, then fix the biggest pattern first.",
      "Space your reviews: the next day, three days later, a week later.",
      "Ask a real person one small question, take the correction and say धन्यवाद."
    ],
    "words": [
      {
        "term": "जी हाँ (jī hāṅ)",
        "means": "yes (polite)",
        "say": "jee haa(n)"
      },
      {
        "term": "जी नहीं (jī nahīṅ)",
        "means": "no (polite)",
        "say": "jee nuh-hee(n)"
      },
      {
        "term": "यह ठीक है? (yah ṭhīk hai?)",
        "means": "is this okay?",
        "say": "yeh theek hai"
      },
      {
        "term": "ठीक है (ṭhīk hai)",
        "means": "okay",
        "say": "theek hai"
      },
      {
        "term": "धन्यवाद (dhanyavād)",
        "means": "thank you",
        "say": "dhun-yuh-vaad"
      },
      {
        "term": "नमक (namak)",
        "means": "salt",
        "say": "nuh-muk"
      },
      {
        "term": "आपका (āpkā)",
        "means": "your (polite)",
        "say": "aap-kaa"
      },
      {
        "term": "एक मिनट (ek minaṭ)",
        "means": "one minute",
        "say": "ek mi-nuṭ"
      }
    ],
    "homework": {
      "deed": "Test your deck, log your mistakes and ask one person for feedback",
      "how": "1. Shuffle your twenty cards and read each aloud without looking. 2. Write your score as a number out of 20. 3. List each missed card and the type of mistake. 4. Redo the biggest pattern and test the missed cards again. 5. Show one card or ten seconds of your recording to a Hindi speaker, a teacher or a language-group friend, and write down what they said.",
      "link": "https://forvo.com"
    }
  },
  {
    "id": "hind101-16",
    "title": "Project, step 4: finish it, show it, name it",
    "minutes": 13,
    "goals": [
      "Finish the kit and gather it into one place to show",
      "Describe the skill honestly on a résumé and in an interview",
      "Choose what to learn next"
    ],
    "steps": [
      {
        "say": "Last sitting. You have a chart, a deck and a recording, and you have tested them. Today you finish the kit and learn to talk about it.",
        "board": {
          "title": "Finish, show, name",
          "lines": [
            "1  Fix the last problems",
            "2  Gather it all in one place",
            "3  Show it to a real person",
            "4  Describe it honestly",
            "5  Choose what comes next"
          ]
        }
      },
      {
        "say": "Finishing means fixing the last things on your log, then stopping. Do not start a new version. A finished small thing beats an endless big thing."
      },
      {
        "say": "Put it all in one place: the chart, the cards, the best recording and your score. A single folder on a computer, or one box on a shelf, is enough.",
        "board": {
          "title": "Gather the kit",
          "lines": [
            "Photo of the chart",
            "Photos of the twenty cards",
            "The best recording",
            "Your scores: first test and last test",
            "One page: what I made and what I learned"
          ]
        }
      },
      {
        "phrase": {
          "text": "आपसे मिलकर खुशी हुई।",
          "say": "āpse milkar khushī huī · aap-seh mil-kar khoo-shee hoo-ee",
          "means": "Nice to meet you."
        }
      },
      {
        "phrase": {
          "text": "मेरा नाम अनु है।",
          "say": "merā nām Anu hai · meh-raa naam uh-nu hai",
          "means": "My name is Anu."
        }
      },
      {
        "speak": {
          "text": "आपसे मिलकर खुशी हुई।",
          "say": "āpse milkar khushī huī · aap-seh mil-kar khoo-shee hoo-ee",
          "means": "Nice to meet you."
        }
      },
      {
        "say": "Now show it to someone. Offer your recording first, because it is short. Then the chart. Then your score. Ask what they heard, not whether it is good."
      },
      {
        "check": {
          "ask": "When you show your kit to a friend, what is the best question to ask?",
          "replies": [
            "Is it perfect?",
            "Which part was easiest to understand?",
            "Do you want to buy it?",
            "Do I need to do it again?"
          ],
          "right": 1,
          "why": "Specific questions get useful answers. “Which part was clearest?” tells you what to keep and what to fix."
        }
      },
      {
        "say": "Now the résumé. Be honest about your level. Beginner is a fine word. It shows you can name your own level, and employers trust that.",
        "board": {
          "title": "Naming the skill honestly",
          "lines": [
            "Languages: Hindi (beginner)",
            "Reads Devanagari; greetings, names, simple words",
            "Built a one-page chart and a 20-card deck",
            "Do not write: fluent, conversational",
            "Never claim a level you cannot show"
          ]
        }
      },
      {
        "check": {
          "ask": "Which résumé line is honest for you now?",
          "replies": [
            "Hindi: fluent",
            "Hindi: conversational",
            "Hindi: beginner, reads the script and greets people",
            "Hindi: native-level"
          ],
          "right": 2,
          "why": "You can read the script and greet people, so “beginner” with those details is true and specific."
        }
      },
      {
        "say": "In a portfolio, show the work: a photo of the chart, the cards and a link to the recording. In an interview, tell it as a short story.",
        "board": {
          "title": "A thirty-second answer",
          "lines": [
            "What I made: a Hindi starter kit",
            "How I tested it: 17 of 20, then 19 of 20",
            "What I learned: spaced review works",
            "What is next: HIND 102 and a partner",
            "Then say: नमस्ते, मेरा नाम … है।"
          ]
        }
      },
      {
        "phrase": {
          "text": "फिर मिलेंगे।",
          "say": "phir milenge · fir mi-len-geh",
          "means": "See you again."
        }
      },
      {
        "phrase": {
          "text": "नमस्ते जी।",
          "say": "namaste jī · nuh-muh-steh jee",
          "means": "Hello, with respect."
        }
      },
      {
        "speak": {
          "text": "मेरा नाम अनु है।",
          "say": "merā nām Anu hai · meh-raa naam uh-nu hai",
          "means": "My name is Anu."
        }
      },
      {
        "speak": {
          "text": "फिर मिलेंगे।",
          "say": "phir milenge · fir mi-len-geh",
          "means": "See you again."
        }
      },
      {
        "code": {
          "title": "Name the skill and tell the story",
          "kind": "write",
          "prompt": "Write a résumé line for Hindi, then a short interview answer about your kit, in four or more sentences. Be honest about your level.",
          "starter": "I speak Hindi fluently.",
          "tests": [
            {
              "name": "Four to eight sentences",
              "sentences": [
                4,
                8
              ]
            },
            {
              "name": "About 45 to 130 words",
              "words": [
                45,
                130
              ]
            },
            {
              "name": "Says beginner",
              "uses": "beginner",
              "flags": "i"
            },
            {
              "name": "Names the project (chart, cards or recording)",
              "uses": "(chart|cards|recording)",
              "flags": "i"
            },
            {
              "name": "Does not claim fluent or conversational",
              "lacks": "\\b(fluent|fluently|conversational)\\b",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with: Languages: Hindi (beginner).",
            "Then say what you built and how you tested it.",
            "End with what you will learn next."
          ],
          "solution": "Languages: Hindi (beginner). I built a one-page Devanagari chart, a deck of twenty word cards and a one-minute recorded introduction. In an interview I would say that I tested myself and improved from 17 to 19 of 20 cards. I can read simple words, greet people and say my name. Next, I plan to take HIND 102 and practice once a week with a language partner.",
          "review": "An honest résumé line that says beginner and is specific, plus a short story: what was made, how it was tested, what comes next.",
          "after": "That is an honest, specific line, and it will stand up when someone asks."
        }
      },
      {
        "say": "Next: HIND 102 teaches joined letters, nasal marks, gender and family words. Outside the game, read every sign and menu you see."
      },
      {
        "say": "Find a practice partner: a classmate, a coworker or a library language group. Ten minutes a week with a person beats hours alone."
      },
      {
        "say": "Do not hide the kit in a drawer. Hang the chart where you will see it daily: a glance a day is free practice."
      },
      {
        "say": "You are free to reward yourself for finishing. You made something real in four short sittings, and that deserves a small celebration."
      },
      {
        "say": "Keep the kit. When you finish HIND 102, add cards. A kit that grows is a kit that works."
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: Nice to meet you.",
          "accept": [
            "आपसे मिलकर खुशी हुई",
            "aapse milkar khushi hui",
            "apse milkar khushi hui",
            "aapse milkar khushi hui",
            "āpse milkar khushī huī"
          ],
          "hint": "aapse …"
        }
      },
      {
        "translate": {
          "ask": "Write in Hindi or romanization: See you again.",
          "accept": [
            "फिर मिलेंगे",
            "phir milenge",
            "fir milenge",
            "phir milege",
            "phir milenge"
          ],
          "hint": "phir …"
        }
      },
      {
        "listen": {
          "text": "फिर मिलेंगे।",
          "ask": "What did she say?",
          "replies": [
            "Thank you",
            "Hello",
            "See you again"
          ],
          "right": 2,
          "why": "फिर मिलेंगे is “See you again.” धन्यवाद is thank you and नमस्ते is hello."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "note": {
          "prompt": "Write your résumé line for Hindi, and the next step you will take after this class.",
          "example": "Languages: Hindi (beginner). Next: HIND 102, and ten minutes a week with a partner"
        }
      },
      {
        "say": "You started with a greeting and ended with something you made and can show. That is how real skills are built. Well done."
      }
    ],
    "recap": [
      "Finish by fixing the last items on your log and stopping. Gather the chart, cards, recording and scores in one place.",
      "Show it with a specific question: which part was clearest?",
      "Name the skill honestly: Hindi (beginner), with what you can do, never fluent or conversational.",
      "Next steps: HIND 102, reading signs and a weekly practice partner."
    ],
    "words": [
      {
        "term": "आपसे मिलकर खुशी हुई (āpse milkar khushī huī)",
        "means": "nice to meet you",
        "say": "aap-seh mil-kar khoo-shee hoo-ee"
      },
      {
        "term": "फिर मिलेंगे (phir milenge)",
        "means": "see you again",
        "say": "fir mi-len-geh"
      },
      {
        "term": "मेरा नाम … है (merā nām … hai)",
        "means": "my name is …",
        "say": "meh-raa naam … hai"
      },
      {
        "term": "नमस्ते (namaste)",
        "means": "hello; goodbye",
        "say": "nuh-muh-steh"
      },
      {
        "term": "धन्यवाद (dhanyavād)",
        "means": "thank you",
        "say": "dhun-yuh-vaad"
      },
      {
        "term": "जी हाँ (jī hāṅ)",
        "means": "yes (polite)",
        "say": "jee haa(n)"
      },
      {
        "term": "ठीक है (ṭhīk hai)",
        "means": "okay",
        "say": "theek hai"
      },
      {
        "term": "आप कैसे हैं? (āp kaise haiṅ?)",
        "means": "how are you?",
        "say": "aap kai-seh hai(n)"
      }
    ],
    "homework": {
      "deed": "Finish your kit, show it to one person and write your résumé line",
      "how": "1. Fix the last problems from your mistake log. 2. Put the chart photo, card photos, best recording and both scores in one folder or box. 3. Show it to one real person, and ask which part was clearest. 4. Write a résumé line for Hindi that says beginner and says what you can do. 5. Write one next step with a date, such as starting HIND 102."
    }
  }
];

export const EXAM = [
  {
    ask: 'You are introduced to a friend’s grandfather and want to be respectful. Which is the best way to greet him?',
    replies: ['जी नहीं।', 'मेरा नाम क्या है?', 'और आप? और आप?', 'नमस्ते, with palms together'],
    right: 3,
    why: 'Namaste, with palms together and a small nod, is the respectful greeting. जी नहीं is a polite no, and the others are not greetings.',
  },
  {
    ask: 'Which sentence uses जी correctly?',
    replies: ['मीना जी, आप कैसे हैं?', 'मेरा नाम अनु जी है।', 'जी मेरा नाम है अनु।', 'आपका नाम जी क्या है?'],
    right: 0,
    why: 'जी goes after another person’s name to honor her. You never put it on your own name.',
  },
  {
    ask: 'How do you ask someone politely for their name?',
    replies: ['मेरा नाम क्या है?', 'आपका नाम क्या है?', 'आप कैसे हैं?', 'आपका नाम धन्यवाद है?'],
    right: 1,
    why: 'आपका नाम क्या है? means “your name what is?” मेरा would be “my,” and आप कैसे हैं asks how someone is.',
  },
  {
    ask: 'Which Devanagari letter is the vowel in the English word “hat,” the a that Hindi writes ai?',
    replies: ['अ', 'आ', 'ऐ', 'औ'],
    right: 2,
    why: 'ऐ is the a of “hat.” अ is the short “uh,” आ is the long “aa” of father, and औ is the aw of “law.”',
  },
  {
    ask: 'When do you draw the line across the top of a Devanagari word?',
    replies: ['Before the first letter', 'After all the letters of the word are written', 'Only above the vowels', 'Never; only print has it'],
    right: 1,
    why: 'You write the letters first and draw the line across the whole word last. It ties the letters into one block.',
  },
  {
    ask: 'Which letter is a g with a breath of air behind it?',
    replies: ['ग', 'ख', 'घ', 'क'],
    right: 2,
    why: 'घ is the breathy g, column 4 of the first row. ग is the plain g, ख is a puffed k and क is the plain k.',
  },
  {
    ask: 'Which letter is said with the tongue tip curled back, as in the word डर, “fear”?',
    replies: ['द', 'त', 'ध', 'ड'],
    right: 3,
    why: 'ड is retroflex, with the tip curled back. द, त and ध all use the tongue on the teeth.',
  },
  {
    ask: 'How do you read the word नमक, “salt”?',
    replies: ['na-mak', 'na-ma-ka', 'mak-na', 'nam-ka'],
    right: 0,
    why: 'Every consonant has an a, but the last a of a word is dropped: न-म-क is na-mak.',
  },
  {
    ask: 'In किताब, the sign ि is written before क. How is the word read?',
    replies: ['ti-kaab', 'ik-taab', 'kai-taab', 'ki-taab'],
    right: 3,
    why: 'ि is written first but read after the consonant it belongs to: कि is ki. So ki-taab, “book.”',
  },
  {
    ask: 'Which spelling is दूध, “milk,” with a long “oo”?',
    replies: ['दुध', 'दूध', 'दीध', 'दोध'],
    right: 1,
    why: 'ू is the long “oo” sign, and ु is the short one. दीध and दोध use the wrong vowels.',
  },
  {
    "ask": "In the four-step method, what do you do with the last letter of चावल, which has no vowel sign?",
    "replies": [
      "Say its a: chāvala",
      "Skip it",
      "Drop its a: chāval",
      "Write it twice"
    ],
    "right": 2,
    "why": "A last letter with no sign loses its built-in a, so चावल is chāval. The middle a stays."
  },
  {
    "ask": "Which pair of words differs by a puff of air after the consonant?",
    "replies": [
      "पल / फल",
      "काम / कम",
      "दाल / डाल",
      "तन / टन"
    ],
    "right": 0,
    "why": "पल, pal, is plain and फल, phal, is puffed. The other pairs differ by vowel length or the curl of the tongue."
  },
  {
    "ask": "You test your breath with a strip of paper held before your lips. Which word makes it flutter?",
    "replies": [
      "पल",
      "दाल",
      "कम",
      "फल"
    ],
    "right": 3,
    "why": "फल has a burst of air after the p. पल, दाल and कम are plain sounds and barely move the paper."
  },
  {
    "ask": "You often mix up ब and व when you write. Which practice plan is best?",
    "replies": [
      "Stare at them for an hour",
      "Write rows saying each aloud, cover and test, then redo only the misses",
      "Avoid words that use them",
      "Write each once a month"
    ],
    "right": 1,
    "why": "Pair shape with sound, test from memory and redo only the misses. Short, repeated practice on what failed is the quickest."
  },
  {
    "ask": "What does “यह नमक नहीं है।” mean?",
    "replies": [
      "This is not salt.",
      "This is salt.",
      "What is salt?",
      "That is sugar."
    ],
    "right": 0,
    "why": "नहीं before है makes “is not.” यह नमक नहीं है is “This is not salt.”"
  },
  {
    "ask": "A guest with a Hindi-sounding name greets you in English at the front desk. What is the best response?",
    "replies": [
      "Answer in Hindi",
      "Ask where he is from",
      "Answer in English, and use Hindi only if he starts in it",
      "Greet him with जी only"
    ],
    "right": 2,
    "why": "Let the guest choose the language. Never assume anything about his background."
  },
  {
    "ask": "A member writes her name मीना as “Mina.” What goes in the Roman column of your sign-in sheet?",
    "replies": [
      "Meena, the common spelling",
      "Mina, as she writes it",
      "Meenaa",
      "Leave it blank"
    ],
    "right": 1,
    "why": "The person decides how her name is written. Ask and copy her spelling."
  },
  {
    "ask": "A customer asks if a jar with a Hindi label has peanuts. You can read only a few words. What do you do?",
    "replies": [
      "Guess from the picture",
      "Say it is probably fine",
      "Tell her to try a little",
      "Read the English ingredient list or ask a manager"
    ],
    "right": 3,
    "why": "Allergies can be dangerous. Never rely on a beginner reading: check the English label and ask someone who knows."
  },
  {
    "ask": "Which project “done” is measurable?",
    "replies": [
      "I feel ready",
      "I studied a lot",
      "I read 18 of my 20 cards from memory",
      "I tried hard"
    ],
    "right": 2,
    "why": "A finish line that can be counted and checked, like 18 of 20 cards read cold, tells you when you are done."
  },
  {
    "ask": "Which résumé line is honest for someone who has finished a first Hindi class?",
    "replies": [
      "Hindi: beginner, reads the script and greets people",
      "Hindi: fluent",
      "Hindi: conversational",
      "Hindi: native-level"
    ],
    "right": 0,
    "why": "Beginner, with what you can actually do, is true and specific. Claiming fluency would not survive a single question."
  },
];
