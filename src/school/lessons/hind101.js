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
];
