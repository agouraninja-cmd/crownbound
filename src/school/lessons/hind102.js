// HIND 102 — Everyday Life & Reading Devanagari. Professor Kavita Bhatnagar, the
// Garland Room in the Marigold Pavilion. The second Hindi class: the rest of the
// script (joined letters, the nasal marks ँ ं, the dot below, the loan sign ॉ),
// then the first sentences: nouns and their gender, "to be" (हूँ, है, हैं), the
// family and "my" (मेरा, मेरी, मेरे, and the का / की / के behind them), and the
// habitual present (पीता हूँ, पीती हूँ, पीते हैं). Same romanization as HIND 101:
// a bar over a vowel is long, ai is the a of "hat", ṅ the nasal hum, ṭ ḍ the
// curled-tongue sounds, ṛ the flap; `say` lines give a plain-letter respelling
// with no capitals and a nasal vowel written (n). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// every spelling to take as right: each list is a slot, a space between slots
const spell = (...slots) => slots.reduce((all, slot) => all.flatMap((a) => slot.map((b) => (a ? `${a} ${b}` : b))), ['']);

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind102-1',
    title: 'Reading it all: joined letters, nasal marks, the dot below',
    minutes: 14,
    goals: [
      'Read joined letters such as स्क, प्य, च्छ and क्ष',
      'Read the nasal marks ँ and ं',
      'Read the dot below: ज़, फ़ and ड़',
    ],
    steps: [
      {
        say: 'Welcome back. Three things are left in the script: joined letters, nasal marks and the dot below. After that you can read almost any Hindi word.',
        board: {
          title: 'HIND 102 · the last of the script',
          lines: [
            'Joined letters: स्कूल, प्यार, अच्छा',
            'Nasal marks: माँ, मैं, हूँ, नहीं',
            'The dot below: ज़रूर, फ़ोन, बड़ा',
            'Then you can read almost any Hindi word',
            'After that: your first real sentences',
          ],
        },
      },
      { say: 'First, joined letters. When two consonants meet with no vowel between them, they join. The first one loses its right-hand stem and leans on the next.' },
      {
        say: 'The small hook under a letter, ्, is the virāma. It says “no vowel here.” Most of the time you do not write it alone; the letters just join.',
        board: {
          title: 'How letters join',
          lines: [
            'स + ् + क = स्क    स्कूल  skūl — school',
            'प + ् + य = प्य    प्यार  pyār — love',
            'च + ् + छ = च्छ    अच्छा  achchhā — good',
            'च + ् + च = च्च    बच्चा  bachchā — child',
            'स + ् + त = स्त    दोस्त  dost — friend',
          ],
        },
      },
      { say: 'Letters with a stem drop it in the first half of a join. Letters with no stem, like ट and ड, stack, as in छुट्टी, “holiday,” or keep the ् showing.' },
      {
        say: 'Four joins have shapes of their own, at the end of the chart. Learn them as whole letters. The last line shows र joined, in प्र.',
        board: {
          title: 'Famous joins',
          lines: [
            'क्ष   ksha    क्षमा  kshamā — forgiveness',
            'त्र   tra     मित्र  mitra — friend',
            'ज्ञ   gya     ज्ञान  gyān — knowledge',
            'श्र   shra    श्री  shrī — Mr., Sri',
            'प्र   pra     प्रेम  prem — love',
          ],
        },
      },
      { say: 'र joins two ways. As the second letter it is a small stroke on the first, as in प्र. As the first it is a hook over the next, as in धर्म, dharm.' },
      { phrase: { text: 'स्कूल', say: 'skūl · skool', means: 'school' } },
      { phrase: { text: 'प्यार', say: 'pyār · pyaar', means: 'love' } },
      { phrase: { text: 'अच्छा', say: 'achchhā · uch-chhaa', means: 'good; okay; I see' } },
      { phrase: { text: 'दोस्त', say: 'dost · dohst', means: 'friend' } },
      { say: 'अच्छा may be the most useful word in Hindi. It means “good.” Said alone, by tone, it means “okay,” “I see,” or “oh, really?”' },
      { speak: { text: 'अच्छा', say: 'achchhā · uch-chhaa', means: 'good; okay; I see' } },
      { speak: { text: 'दोस्त', say: 'dost · dohst', means: 'friend' } },
      {
        say: 'Now the nasal marks. A moon with a dot, ँ, and a plain dot, ं, make the same sound: the vowel hums through your nose.',
        board: {
          title: 'The two nasal marks',
          lines: [
            'ँ  chandrabindu:  माँ māṅ · हूँ hūṅ · यहाँ yahāṅ',
            'ं  anusvāra:  मैं maiṅ · हैं haiṅ · नहीं nahīṅ',
            'Use ँ when there is room above the line',
            'Use ं when a sign already sits above it',
            'Before a letter: हिंदी hindī · गंगा gaṅgā',
          ],
        },
      },
      { say: 'Many people write the plain dot everywhere, even मां. Both read the same. Before a consonant it is that row’s nasal: n in हिंदी, ng in गंगा.' },
      { phrase: { text: 'मैं यहाँ हूँ।', say: 'maiṅ yahāṅ hūṅ · mai(n) yuh-haa(n) hoo(n)', means: 'I am here.' } },
      { speak: { text: 'मैं यहाँ हूँ।', say: 'maiṅ yahāṅ hūṅ · mai(n) yuh-haa(n) hoo(n)', means: 'I am here.' } },
      {
        say: 'The dot below is the nukta. It marks sounds borrowed from Persian, Arabic or English: ज़ is z, and फ़ is f. Some speakers blur them into ज and फ.',
        board: {
          title: 'The dot below (nukta)',
          lines: [
            'ज़   za     ज़रूर  zarūr — certainly',
            'फ़   fa     फ़ोन  fon — phone',
            'ख़   kha, a rasp, as in “loch”     ख़ास  khās — special',
            'ड़ ढ़   ṛa, ṛha: a quick flap     बड़ा  baṛā — big',
            'Without the dot:  ज j · फ ph · ख kh · ड ḍ',
          ],
        },
      },
      { say: 'ड़ and ढ़ are different: they are native Hindi sounds, a quick flick of the tongue from the curled position. They never start a word. बड़ा is “big.”' },
      { say: 'One last sign, for English words: ॉ, the vowel of “ball.” It spells डॉक्टर and कॉफ़ी; as a letter on its own it is ऑ, in ऑटो.' },
      { say: 'One vowel from Sanskrit: ऋ, said ri. As a sign it hangs under a letter, ृ: कृपया, kri-pa-yaa, the “please” on signs. Now you have the script.' },
      { phrase: { text: 'ज़रूर', say: 'zarūr · zuh-roor', means: 'Of course; certainly' } },
      {
        lab: {
          title: 'Joined letters at the slates',
          at: 1,
          intro: 'Come over to the writing slates. Meenu writes words with joined letters. Read each one, and she will tell you if you are right.',
          steps: [
            {
              do: 'Read the first word',
              ask: 'Meenu writes स्कूल. How do you read it?',
              replies: ['skūl, “school”', 'sukūl', 'kūsl'],
              right: 0,
              why: 'स and क join with no vowel between them: sk. Then ू and ल. So skūl, one beat at the start, not su-kūl.',
            },
            {
              do: 'Read the second word',
              ask: 'She writes अच्छा. Which is it?',
              replies: ['a-chā, one short ch', 'achchhā, “good”', 'akshā'],
              right: 1,
              why: 'च्छ is च joined to छ, so the sound is held: ach-chha. Then ा. It is achchhā, the word for “good.”',
            },
            {
              do: 'Meenu writes ज़रूर and ज',
              ask: 'The first has a dot below. How is the dotted ज़ said?',
              replies: ['Like English z', 'Like English j', 'Like sh'],
              right: 0,
              why: 'The dot makes ज (j) into ज़ (z). Without it, ज is the j of “jam.” ज़रूर, zarūr, means “certainly.”',
            },
            {
              do: 'Meenu writes मैं',
              ask: 'The dot above the letter means:',
              replies: ['A hum through the nose', 'A short pause', 'Skip the vowel'],
              right: 0,
              why: 'ं is the anusvāra, a nasal hum. मैं is maiṅ, “I.” Do not close the n with your tongue.',
            },
            { do: 'Read the last word', see: 'She writes विद्यार्थी. You read it piece by piece: वि, then द्या, then र्थी. Vid-yaar-thee, “student!” Meenu claps. “शाबाश!”' },
          ],
          record: 'Write three words with joined letters, and say them aloud: how many beats does each one have?',
          after: 'Joined letters look hard on a chart and easy in words. Each is just two letters that share a vowel.',
        },
      },
      {
        check: {
          ask: 'How do you read हिंदी, the word for the language Hindi?',
          replies: ['hi-dee, with nothing from the dot', 'hin-dee, with an n', 'him-dee, with an m'],
          right: 1,
          why: 'The dot before द is the nasal of its row, which is n. So hin-dee. Before ग it would be ṅ, as in गंगा.',
        },
      },
      {
        check: {
          ask: 'What makes ड़ different from ड?',
          replies: ['It is a z sound from Persian', 'It is silent', 'It is a quick flap of the tongue, a native Hindi sound'],
          right: 2,
          why: 'ड़ is a flap: the tongue flicks from the curled position. It never starts a word. The z sound is ज़.',
        },
      },
      {
        check: {
          ask: 'How is च्च read in बच्चा, “child”?',
          replies: ['ba-cha, one ch', 'buch-chaa, with the ch held', 'bak-chaa'],
          right: 1,
          why: 'A joined double letter is a held sound: bach-chā. If you said only one ch, you would have a different word.',
        },
      },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): school', accept: ['स्कूल', 'skool', 'skul', 'skuul', 'school', 'skūl'], hint: 'sk… (the two letters join)' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): friend', accept: ['दोस्त', 'dost', 'dohst', 'मित्र', 'mitra', 'mitr'], hint: 'do… (then s and t join)' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): mother', accept: ['माँ', 'मां', 'माता', 'मम्मी', 'maa', 'maan', 'ma', 'mata', 'mummy'], hint: 'maa (a nasal vowel)' } },
      { listen: { text: 'अच्छा?', ask: 'Said with a rising tone, what does she most likely mean?', replies: ['Oh, really?', 'Goodbye', 'Thank you'], right: 0, why: 'अच्छा? with a rising tone is “oh, really?” Said flat, it means “I see” or “okay.” Tone does most of the work.' } },
      { listen: { text: 'ज़रूर', ask: 'What does she mean?', replies: ['Maybe', 'Never', 'Of course'], right: 2, why: 'ज़रूर, zarūr, is “of course” or “certainly.” It comes from Persian, which is why it has the dotted ज़.' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write five words with joined letters, three with nasal marks and two with a dot below, each with its meaning.',
          example: 'स्कूल school · प्यार love · अच्छा good · दोस्त friend · बच्चा child; माँ mother · मैं I · हैं are; ज़रूर certainly · फ़ोन phone',
        },
      },
      { say: 'That is the script, all but a few rare signs. Next, sentences: nouns, gender and the little word है. You can read them all now. Well done.' },
    ],
    recap: [
      'Two consonants with no vowel between them join; the first loses its stem. The virāma ् says “no vowel here.”',
      'क्ष त्र ज्ञ श्र are joins with shapes of their own. र joins as a stroke (प्र) or a hook (धर्म).',
      'ँ and ं hum the vowel through the nose. Before a consonant the dot is the nasal of its row.',
      'The dot below marks borrowed sounds: ज़ is z, फ़ is f. ड़ and ढ़ are flaps, and they never start a word. ृ, from ऋ, is ri.',
    ],
    words: [
      { term: 'स्कूल (skūl)', means: 'school', say: 'skool' },
      { term: 'प्यार (pyār)', means: 'love', say: 'pyaar' },
      { term: 'अच्छा (achchhā)', means: 'good; okay; I see', say: 'uch-chhaa' },
      { term: 'बच्चा (bachchā)', means: 'child', say: 'buch-chaa' },
      { term: 'दोस्त (dost)', means: 'friend', say: 'dohst' },
      { term: 'हिंदी (hindī)', means: 'Hindi', say: 'hin-dee' },
      { term: 'माँ (māṅ)', means: 'mother', say: 'maa(n)' },
      { term: 'मैं (maiṅ)', means: 'I', say: 'mai(n)' },
      { term: 'यहाँ (yahāṅ)', means: 'here', say: 'yuh-haa(n)' },
      { term: 'ज़रूर (zarūr)', means: 'of course; certainly', say: 'zuh-roor' },
      { term: 'फ़ोन (fon)', means: 'phone', say: 'fohn' },
      { term: 'बड़ा (baṛā)', means: 'big', say: 'buh-raa, with a flap' },
    ],
    homework: {
      deed: 'Read ten Hindi words with joined letters or marks, aloud',
      how: 'Find a Hindi page: a Hindi Wikipedia article, a film poster, a product label, a street sign in a photo. Pick ten words that have a joined letter, a nasal mark or a dot below. Write each with romanization, say it aloud, and check the beats.',
      link: 'https://hi.wikipedia.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind102-2',
    title: 'Nouns have gender: लड़का, लड़की, and है / हैं',
    minutes: 14,
    goals: [
      'Tell masculine from feminine nouns by their endings',
      'Choose हूँ, है or हैं for the person you mean',
      'Ask a question with क्या and say “not” with नहीं',
    ],
    steps: [
      {
        say: 'Every Hindi noun is masculine or feminine, a person or a table. There is no neuter. Learn the gender with the word: it changes what is around it.',
        board: {
          title: 'Every noun has a gender',
          lines: [
            'लड़का   laṛkā — boy   (masculine)',
            'लड़की   laṛkī — girl   (feminine)',
            'A table has a gender too, and so does tea',
            'It changes the words around the noun',
            'है / हैं — is / are',
          ],
        },
      },
      { say: 'For people it is no surprise: लड़का is a boy and लड़की is a girl. For things it is just a fact: चाय is feminine, and दूध is masculine.' },
      {
        say: 'The ending is a clue. Nouns ending in -ā are usually masculine, and nouns ending in -ī are usually feminine. Usually, not always.',
        board: {
          title: 'Clues in the ending',
          lines: [
            '-ā usually masculine:  लड़का, कमरा (room), केला (banana)',
            '-ī usually feminine:  लड़की, रोटी, कुर्सी (chair)',
            'Exceptions in -ī, masculine: पानी, घी, आदमी (man)',
            'Exceptions in -ā, feminine: दवा (medicine), हवा (air)',
            'So learn each noun with its gender',
          ],
        },
      },
      { say: 'Try it on things near you. यह कमरा है, यह कुर्सी है. The है does not change with gender, but the words beside the noun do, as you will see with “my.”' },
      {
        say: 'Nouns that end in a consonant can be either one. Here are the ones you know, sorted. Say them with their gender until it feels natural.',
        board: {
          title: 'Masculine and feminine',
          lines: [
            'masculine:  दूध  पानी  फल  घर  नाम  दिन  मकान',
            'feminine:  चाय  रोटी  किताब  दाल  रात  मेज़ (table)',
            'Say them in a sentence: यह दूध है, यह चाय है',
          ],
        },
      },
      {
        say: 'Now “to be.” Hindi has a different form for each person. है goes with he, she, it and this. हैं goes with they, we and आप. हूँ is for “I.”',
        board: {
          title: 'To be: हूँ, है, हैं',
          lines: [
            'मैं … हूँ      I am',
            'यह / वह … है      this / that is (he, she, it)',
            'ये / वे … हैं      these / those are (they)',
            'आप / हम … हैं      you (polite) are · we are',
            'तुम … हो      you (to a friend), HIND 302',
          ],
        },
      },
      { say: 'Notice यह and वह. They mean “this” and “that,” and also “he,” “she” and “it.” In speech you hear “yeh” and “voh.” They do not split by gender.' },
      { say: 'Hindi has no little words for “a” and “the.” यह किताब है can mean “this is a book” or “this is the book.” Context tells you which.' },
      { phrase: { text: 'यह लड़का है।', say: 'yah laṛkā hai · yeh lur-kaa hai', means: 'This is a boy.' } },
      { phrase: { text: 'वह लड़की है।', say: 'vah laṛkī hai · voh lur-kee hai', means: 'That is a girl; she is a girl.' } },
      { speak: { text: 'यह लड़का है।', say: 'yah laṛkā hai · yeh lur-kaa hai', means: 'This is a boy.' } },
      { say: 'For तुम, a friend, the form is हो: तुम विद्यार्थी हो. HIND 302 explains तुम and तू. For now, use आप with everyone, and you will never offend.' },
      {
        say: 'More than one? The noun often changes, and the verb must say है or हैं to match. Here are the main patterns for making a plural.',
        board: {
          title: 'Plurals, the main patterns',
          lines: [
            'लड़का → लड़के      (-ā → -e)',
            'लड़की → लड़कियाँ      (-ī → -iyāṅ)',
            'किताब → किताबें      (feminine: add -eṅ)',
            'घर, फल, दिन → no change (masculine in a consonant)',
            'ये लड़के हैं।   वे लड़कियाँ हैं।',
          ],
        },
      },
      { phrase: { text: 'ये लड़के हैं।', say: 'ye laṛke haiṅ · yeh lur-keh hai(n)', means: 'These are boys.' } },
      { phrase: { text: 'वे लड़कियाँ हैं।', say: 've laṛkiyāṅ haiṅ · veh lur-ki-yaa(n) hai(n)', means: 'Those are girls.' } },
      { speak: { text: 'वे लड़कियाँ हैं।', say: 've laṛkiyāṅ haiṅ · veh lur-ki-yaa(n) hai(n)', means: 'Those are girls.' } },
      {
        say: 'Questions are easy. Put क्या at the start for yes or no. क्या also means “what,” so यह क्या है? asks about a thing. Say “not” with नहीं before है.',
        board: {
          title: 'Questions, and “not”',
          lines: [
            'क्या यह किताब है?   Is this a book?',
            'जी हाँ, यह किताब है।   Yes, it is a book.',
            'यह क्या है?   What is this?',
            'यह चाय है।   This is tea.',
            'यह किताब नहीं है।   This is not a book.',
          ],
        },
      },
      { phrase: { text: 'यह क्या है?', say: 'yah kyā hai? · yeh kyaa hai', means: 'What is this?' } },
      { phrase: { text: 'यह किताब नहीं है।', say: 'yah kitāb nahīṅ hai · yeh ki-taab nuh-hee(n) hai', means: 'This is not a book.' } },
      { speak: { text: 'मैं विद्यार्थी हूँ।', say: 'maiṅ vidyārthī hūṅ · mai(n) vid-yaar-thee hoo(n)', means: 'I am a student.' } },
      {
        lab: {
          title: 'What is this? at the chai stall',
          at: 2,
          intro: 'Come over to the chai stall. Raju likes a quiz. He holds up things and asks you what they are. Answer in a full sentence.',
          steps: [
            {
              do: 'Raju holds up a clay cup',
              ask: 'He says “यह क्या है?” What does he want?',
              replies: ['The name of the thing', 'The price of the cup', 'Your name'],
              right: 0,
              why: 'क्या is “what,” यह is “this,” है is “is.” He wants to hear what it is. The cup is a कुल्हड़, a kulhar.',
            },
            {
              do: 'Answer him',
              ask: 'One cup, masculine. Which answer is right?',
              replies: ['यह कुल्हड़ हैं।', 'यह कुल्हड़ है।', 'यह कुल्हड़ हूँ।'],
              right: 1,
              why: 'One thing, so है. हैं is for more than one, or for आप. हूँ goes only with मैं.',
            },
            {
              do: 'He lines up three cups',
              ask: 'He asks “ये क्या हैं?” How do you answer?',
              replies: ['ये कुल्हड़ है।', 'ये कुल्हड़ हैं।'],
              right: 1,
              why: 'More than one, so हैं. Notice कुल्हड़ itself does not change: masculine nouns in a consonant keep the same plural.',
            },
            {
              do: 'He shows you a glass of tea',
              ask: 'He asks “क्या यह दूध है?” It is tea. Which answer?',
              replies: ['जी हाँ, यह दूध नहीं है।', 'जी नहीं, यह नहीं दूध है।', 'जी नहीं, यह दूध नहीं है।'],
              right: 2,
              why: 'जी नहीं is a polite no, and नहीं sits right before है: यह दूध नहीं है. The first answer says yes and no together.',
            },
            { do: 'Wait for his verdict', see: 'Raju laughs and slaps the counter. “शाबाश!” (Well done!) He fills the cup you were holding. “यह चाय है, आपके लिए!” (This is tea, for you.)' },
          ],
          record: 'Name five things around you in Hindi, with their gender, and say each one as “यह … है.”',
          after: 'That is how every Hindi sentence works: a thing, a gender, and the right form of “is.”',
        },
      },
      {
        check: {
          ask: 'Which of these nouns is feminine?',
          replies: ['दूध', 'पानी', 'चाय', 'मकान'],
          right: 2,
          why: 'चाय is feminine. दूध, पानी and मकान are masculine. A noun’s ending sometimes hints at gender, but with words in a consonant you must learn it.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “These are girls”?',
          replies: ['ये लड़कियाँ है।', 'ये लड़कियाँ हैं।', 'ये लड़की हूँ।', 'ये लड़के हैं।'],
          right: 1,
          why: 'Plural girls: लड़कियाँ. “These are” takes ये and हैं. The last one means “these are boys.”',
        },
      },
      {
        check: {
          ask: 'Which sentence means “This is not a book”?',
          replies: ['यह नहीं किताब है।', 'नहीं यह किताब है।', 'यह किताब नहीं है।'],
          right: 2,
          why: 'नहीं goes right before है, and है stays last: यह किताब नहीं है.',
        },
      },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): This is a boy.', accept: ['यह लड़का है', ...spell(['yah', 'yeh', 'ye'], ['ladka', 'larka', 'laadka', 'laraka', 'ladkaa', 'larkaa'], ['hai'])], hint: 'yah … hai (boy = laṛkā)' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): Is this a book?', accept: ['क्या यह किताब है', ...spell(['kya', 'kyaa'], ['yah', 'yeh', 'ye'], ['kitab', 'kitaab'], ['hai'])], hint: 'kya … hai' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): I am a student.', accept: ['मैं विद्यार्थी हूँ', 'मैं विद्यार्थी हूं', 'मैं छात्र हूँ', 'मैं छात्र हूं', 'मैं छात्रा हूँ', 'मैं छात्रा हूं', ...spell(['main', 'mai', 'mein'], ['vidyarthi', 'vidyaarthi', 'vidhyarthi', 'chhatra', 'chatra', 'chhaatra', 'chhatraa'], ['hoon', 'hun', 'hu'])], hint: 'main … hoon' } },
      { listen: { text: 'वह लड़की है।', ask: 'Who is she talking about?', replies: ['A girl', 'A boy', 'A book'], right: 0, why: 'वह लड़की है is “that is a girl,” or “she is a girl.” लड़की is the feminine word.' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four masculine nouns and four feminine nouns you know, with the form of “is” each takes in यह … है.',
          example: 'masculine: दूध, पानी, घर, दिन — feminine: चाय, रोटी, किताब, रात — यह दूध है, यह चाय है',
        },
      },
      { say: 'You can now name things, count who is who and ask what is what. Next, your own people: the family, and the word “my.”' },
    ],
    recap: [
      'Every noun is masculine or feminine. -ā tends to be masculine and -ī feminine, but learn each noun with its gender.',
      'हूँ goes with मैं, है with यह, वह and one thing, and हैं with ये, वे, हम and आप.',
      'Plurals: लड़का → लड़के, लड़की → लड़कियाँ, किताब → किताबें. Many masculine nouns do not change.',
      'क्या starts a yes–no question and also means “what.” नहीं goes just before है.',
    ],
    words: [
      { term: 'लड़का (laṛkā)', means: 'boy (masculine)', say: 'lur-kaa' },
      { term: 'लड़की (laṛkī)', means: 'girl (feminine)', say: 'lur-kee' },
      { term: 'यह / वह (yah / vah)', means: 'this / that; he, she, it', say: 'yeh / voh' },
      { term: 'ये / वे (ye / ve)', means: 'these / those; they', say: 'yeh / veh' },
      { term: 'है / हैं (hai / haiṅ)', means: 'is / are', say: 'hai / hai(n)' },
      { term: 'हूँ (hūṅ)', means: 'am', say: 'hoo(n)' },
      { term: 'क्या (kyā)', means: 'what; question word', say: 'kyaa' },
      { term: 'किताब (kitāb)', means: 'book (feminine)', say: 'ki-taab' },
      { term: 'कमरा (kamrā)', means: 'room (masculine)', say: 'kam-raa' },
      { term: 'मेज़ (mez)', means: 'table (feminine)', say: 'mez' },
      { term: 'कुर्सी (kursī)', means: 'chair (feminine)', say: 'kur-see' },
      { term: 'विद्यार्थी (vidyārthī)', means: 'student', say: 'vid-yaar-thee' },
    ],
    homework: {
      deed: 'Label ten things in your home with a Hindi sentence',
      how: 'Write ten slips, each with a thing around you and its gender, such as यह मेज़ है or यह दरवाज़ा है. Look up each gender in a dictionary such as Shabdkosh or the Oxford Hindi dictionary. Stick the slips on the things. Say each sentence as you pass.',
      link: 'https://www.shabdkosh.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind102-3',
    title: 'Family and “my”: मेरा, मेरी, मेरे',
    minutes: 14,
    goals: [
      'Name the people in a family',
      'Choose मेरा, मेरी or मेरे to match the thing owned',
      'Say whose it is with का, की, के',
    ],
    steps: [
      {
        say: 'Now your own people. Family words are among the first any language teaches you, and Hindi has rich ones. Start with the closest.',
        board: {
          title: 'My family',
          lines: [
            'माँ   māṅ — mother',
            'पिताजी   pitājī — father   (also पापा)',
            'भाई   bhāī — brother      बहन   bahan — sister',
            'बेटा   beṭā — son      बेटी   beṭī — daughter',
            'परिवार   parivār — family',
          ],
        },
      },
      {
        say: 'Hindi tells you which side a grandparent is on. Your father’s parents are दादा and दादी. Your mother’s parents are नाना and नानी.',
        board: {
          title: 'Grandparents',
          lines: [
            'दादा   dādā — father’s father',
            'दादी   dādī — father’s mother',
            'नाना   nānā — mother’s father',
            'नानी   nānī — mother’s mother',
            'Add जी to show respect: दादीजी, नानाजी',
          ],
        },
      },
      { say: 'Uncles and aunts split by side too. चाचा is your father’s younger brother, and मामा is your mother’s brother. Hindi families keep track of who is who.' },
      { say: 'Notice the pairs: दादा and दादी, नाना and नानी, बेटा and बेटी, लड़का and लड़की. The male word ends in -ā, the female in -ī. Often, not always.' },
      {
        say: 'Now “my.” It has three forms. Here is the key: it agrees with the thing you own, not with you. A woman says मेरा भाई, because भाई is masculine.',
        board: {
          title: 'मेरा, मेरी, मेरे',
          lines: [
            'मेरा   merā   — my, with a masculine thing',
            'मेरी   merī   — my, with a feminine thing',
            'मेरे   mere   — my, with masculine plural things',
            'मेरा भाई   my brother',
            'मेरी बहन   my sister',
          ],
        },
      },
      { say: 'मेरा, मेरी, मेरे work just like the का, की, के from HIND 101. The thing owned decides: का for masculine, की for feminine, and के for masculine plural.' },
      {
        say: 'The same family of words gives “your,” “his, her” and “our.” For a person’s name, put the owner first and then का, की or के.',
        board: {
          title: 'Your, his and her, our',
          lines: [
            'आपका / आपकी / आपके   your (polite)',
            'उसका / उसकी / उसके   his, her, its',
            'हमारा / हमारी / हमारे   our',
            'रवि का भाई   Ravi’s brother',
            'मीना की बहन   Meena’s sister',
          ],
        },
      },
      { say: 'The owner never changes the word. रवि का भाई is “Ravi’s brother,” and with a sister it is रवि की बहन. The thing owned picks का or की.' },
      { phrase: { text: 'यह मेरा भाई है।', say: 'yah merā bhāī hai · yeh meh-raa bhaa-ee hai', means: 'This is my brother.' } },
      { phrase: { text: 'यह मेरी बहन है।', say: 'yah merī bahan hai · yeh meh-ree beh-hun hai', means: 'This is my sister.' } },
      { phrase: { text: 'ये मेरे पिताजी हैं।', say: 'ye mere pitājī haiṅ · yeh meh-reh pi-taa-jee hai(n)', means: 'This is my father. (respectful)' } },
      { phrase: { text: 'ये मेरी माँ हैं।', say: 'ye merī māṅ haiṅ · yeh meh-ree maa(n) hai(n)', means: 'This is my mother. (respectful)' } },
      { say: 'See हैं in the last two. When you introduce a parent or an elder, you say ये and हैं, even for one person. It is the आप rule again, shown as respect.' },
      { say: 'With a respected man Hindi also uses मेरे, the plural “my,” even for one: ये मेरे पिताजी हैं. A woman keeps मेरी: ये मेरी माँ हैं.' },
      { speak: { text: 'ये मेरे पिताजी हैं।', say: 'ye mere pitājī haiṅ · yeh meh-reh pi-taa-jee hai(n)', means: 'This is my father. (respectful)' } },
      { speak: { text: 'यह मेरी बहन है।', say: 'yah merī bahan hai · yeh meh-ree beh-hun hai', means: 'This is my sister.' } },
      {
        say: 'Remember आप कैसी हैं, said to a woman? कैसा, कैसी, कैसे agrees too, with the person asked. Now you can ask about someone’s family.',
        board: {
          title: 'Family sentences',
          lines: [
            'मेरा परिवार बड़ा है।   My family is big.',
            'मेरी माँ अध्यापिका हैं।   My mother is a teacher.',
            'मेरे पिताजी डॉक्टर हैं।   My father is a doctor.',
            'आपकी बहन कैसी है?   How is your sister?',
            'आपका भाई कैसा है?   How is your brother?',
          ],
        },
      },
      { say: 'Adjectives in -ā agree the same way: बड़ा, बड़ी, बड़े and अच्छा, अच्छी, अच्छे. बड़ा परिवार, बड़ी बहन, अच्छे दोस्त. The pattern is everywhere in Hindi.' },
      { speak: { text: 'मेरा परिवार बड़ा है।', say: 'merā parivār baṛā hai · meh-raa puh-ri-vaar buh-raa hai', means: 'My family is big.' } },
      {
        lab: {
          title: 'The family tree',
          at: 0,
          intro: 'Come to the demonstration table. I have drawn a family tree on a stand. The family speaks in turn, and you choose the right word for “my.”',
          steps: [
            { do: 'Look at the tree', see: 'In the middle: Ravi. Beside him, his sister Meena. Above: his mother Sunita, his father Anil, and his father’s mother, Kamla. Each name has a little Hindi label.' },
            {
              do: 'Ravi points to Meena',
              ask: 'He says: “यह ___ बहन है।” Which word fits?',
              replies: ['मेरा', 'मेरी', 'मेरे'],
              right: 1,
              why: 'बहन is feminine, so मेरी. Ravi is a man, but that does not matter: the thing owned decides.',
            },
            {
              do: 'Meena points to Ravi',
              ask: 'She says: “यह ___ भाई है।” Which word fits?',
              replies: ['मेरी', 'मेरे', 'मेरा'],
              right: 2,
              why: 'भाई is masculine, so मेरा, even though Meena is a woman. The speaker never changes the word.',
            },
            {
              do: 'Ravi points to his father Anil',
              ask: 'Respectfully he says: “ये ___ पिताजी हैं।”',
              replies: ['मेरे', 'मेरा', 'मेरी'],
              right: 0,
              why: 'With a respected man Hindi uses मेरे, the plural “my,” and हैं. ये मेरे पिताजी हैं is the polite introduction.',
            },
            {
              do: 'Ravi points to Kamla, his father’s mother',
              ask: 'He says: “ये ___ दादी हैं।”',
              replies: ['मेरा', 'मेरी', 'मेरे'],
              right: 1,
              why: 'दादी is feminine, so मेरी. Respect gives हैं, but the “my” follows the gender: दादी is feminine.',
            },
          ],
          record: 'Draw your own family tree and label three people the Hindi way, with the right “my.”',
          after: 'You introduced a whole family without one mistake. The thing owned decides, every time.',
        },
      },
      {
        check: {
          ask: 'Anu is a girl. How does she say “my brother is a student”?',
          replies: ['मेरा भाई विद्यार्थी है।', 'मेरी भाई विद्यार्थी है।', 'मेरे बहन विद्यार्थी है।'],
          right: 0,
          why: 'मेरा follows भाई, which is masculine, not Anu. That is why Anu says मेरा भाई. The speaker’s gender never changes “my.”',
        },
      },
      {
        check: {
          ask: 'Which is the correct way to say “Ravi’s sister”?',
          replies: ['रवि का बहन', 'रवि की बहन', 'रवि के बहन'],
          right: 1,
          why: 'बहन is feminine, so की. का is for masculine and के for plural. The owner, Ravi, does not change anything.',
        },
      },
      {
        check: {
          ask: 'Complete it: मेरी बहन ___ है. (My sister is older. Of a person, “big” means older.)',
          replies: ['बड़ा', 'बड़े', 'बड़ी'],
          right: 2,
          why: 'बहन is feminine, so the adjective is बड़ी. The ending -ī shows a feminine thing, as in मेरी.',
        },
      },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): This is my sister.', accept: ['यह मेरी बहन है', ...spell(['yah', 'yeh', 'ye'], ['meri', 'merii'], ['bahan', 'behen', 'bahen', 'behan'], ['hai'])], hint: 'yah … bahan hai' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): My family is big.', accept: ['मेरा परिवार बड़ा है', ...spell(['mera', 'meraa'], ['parivar', 'parivaar'], ['bada', 'baraa', 'bara', 'badaa'], ['hai'])], hint: 'mera … hai' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): Ravi’s brother', accept: ['रवि का भाई', ...spell(['ravi'], ['ka', 'kaa'], ['bhai', 'bhaai'])], hint: 'ravi … bhai' } },
      { listen: { text: 'ये मेरी माँ हैं।', ask: 'Who is she introducing?', replies: ['Her mother', 'Her sister', 'Her daughter'], right: 0, why: 'माँ is mother, and हैं with ये shows respect. मेरी matches माँ, which is feminine.' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write six sentences about your own family, with the right मेरा, मेरी or मेरे, and underline the thing each one agrees with.',
          example: 'मेरी माँ अध्यापिका हैं। मेरा भाई बड़ा है। मेरे पिताजी डॉक्टर हैं। — मेरी माँ, मेरा भाई, मेरे पिताजी',
        },
      },
      { say: 'Now you can say who your people are. One lesson left: what you do all day, and verbs that match you.' },
    ],
    recap: [
      'Family words: माँ, पिताजी, भाई, बहन, बेटा, बेटी, and दादा/दादी and नाना/नानी by side. In pairs like बेटा/बेटी, -ā is male and -ī female.',
      'मेरा, मेरी, मेरे agree with the thing owned, not with the owner. A woman still says मेरा भाई.',
      'का, की, के make “of”: रवि का भाई, मीना की बहन. आपका, उसकी, हमारे follow the same pattern.',
      'For an elder, say ये … हैं. Adjectives ending in -ā agree the same way: बड़ा, बड़ी, बड़े.',
    ],
    words: [
      { term: 'माँ (māṅ)', means: 'mother', say: 'maa(n)' },
      { term: 'पिताजी (pitājī)', means: 'father (respectful)', say: 'pi-taa-jee' },
      { term: 'भाई (bhāī)', means: 'brother', say: 'bhaa-ee' },
      { term: 'बहन (bahan)', means: 'sister', say: 'beh-hun' },
      { term: 'बेटा / बेटी (beṭā / beṭī)', means: 'son / daughter', say: 'beh-taa / beh-tee' },
      { term: 'दादा / दादी (dādā / dādī)', means: 'father’s father / father’s mother', say: 'daa-daa / daa-dee' },
      { term: 'नाना / नानी (nānā / nānī)', means: 'mother’s father / mother’s mother', say: 'naa-naa / naa-nee' },
      { term: 'परिवार (parivār)', means: 'family', say: 'puh-ri-vaar' },
      { term: 'मेरा / मेरी / मेरे (merā / merī / mere)', means: 'my', say: 'meh-raa / meh-ree / meh-reh' },
      { term: 'आपका / आपकी / आपके (āpkā)', means: 'your (polite)', say: 'aap-kaa / aap-kee / aap-keh' },
      { term: 'का / की / के (kā / kī / ke)', means: 'of; ’s (the owned thing decides)', say: 'kaa / kee / keh' },
      { term: 'बड़ा / बड़ी (baṛā / baṛī)', means: 'big; elder', say: 'buh-raa / buh-ree' },
    ],
    homework: {
      deed: 'Introduce five people from your family or friends in Hindi',
      how: 'Choose five real people. For each, write one sentence: यह मेरा/मेरी … है, or ये मेरे/मेरी … हैं for an elder. Check the gender of each word in a dictionary. Say the five sentences aloud, then say one to a real person if you can.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind102-4',
    title: 'Your day: “मैं चाय पीता हूँ” and verbs that match you',
    minutes: 14,
    goals: [
      'Build the habitual present: पीता हूँ, पीती हूँ, पीते हैं',
      'Make the verb match the person doing it',
      'Say what you do each day, and what you do not',
    ],
    steps: [
      {
        say: 'Now the verbs of your day. In Hindi the verb matches the person doing it: a man says पीता हूँ, and a woman says पीती हूँ.',
        board: {
          title: 'The verb matches you',
          lines: [
            'मैं चाय पीता हूँ।   I drink tea. (a man)',
            'मैं चाय पीती हूँ।   I drink tea. (a woman)',
            'वह रोटी खाता है।   He eats flatbread.',
            'वह रोटी खाती है।   She eats flatbread.',
            'The same sentence; the ending shows who speaks',
          ],
        },
      },
      {
        say: 'Here is the recipe. The dictionary form ends in ना. Drop the ना, add ता, ती or ते, and finish with हूँ, है or हैं. That is what you do, regularly.',
        board: {
          title: 'The habit recipe',
          lines: [
            'पीना   pīnā — to drink   (the dictionary form)',
            'drop ना:   पी',
            'add -ता / -ती / -ते:   पीता, पीती, पीते',
            'add हूँ / है / हैं:   पीता हूँ · पीती है · पीते हैं',
            '“I drink” · “she drinks” · “they drink”',
          ],
        },
      },
      { say: 'Only the ending moves. The stem, पी in पीता, पीती and पीते, stays put. So you learn a verb once and say it any way you need.' },
      { say: 'The ending works like अच्छा: -ā for one man, -ī for a woman, one or many, and -e for several men, or for आप said to a man.' },
      {
        say: 'Here is the full table. The हूँ, है, हैं you learned last time come back, and the verb ending matches whoever acts.',
        board: {
          title: 'Who does it',
          lines: [
            'मैं … ता हूँ  (man)       मैं … ती हूँ  (woman)',
            'वह … ता है  (he)       वह … ती है  (she)',
            'हम / वे … ते हैं  (we, they: men or a mixed group)',
            'आप … ते हैं  (you, a man)    आप … ती हैं  (a woman)',
            'Women, even many: ती हैं.  वे पीती हैं = they (women) drink',
          ],
        },
      },
      { say: 'Every verb you meet follows the recipe, even ones you have not seen: लिखना, लिखता हूँ, “I write”; देखना, देखता हूँ, “I watch.”' },
      { say: 'Say your own. I am a woman, so I say पीती हूँ and जाती हूँ. A man says पीता हूँ and जाता हूँ. Both are right. They match whoever speaks.' },
      {
        say: 'Here are the verbs of an ordinary day, with the time words that go with them. You already know most of the sounds.',
        board: {
          title: 'Verbs of the day',
          lines: [
            'उठना  uṭhnā — to get up      सोना  sonā — to sleep',
            'खाना  khānā — to eat      पीना  pīnā — to drink',
            'जाना  jānā — to go      पढ़ना  paṛhnā — to read; to study',
            'करना  karnā — to do      काम करना  to work',
            'सुबह morning · शाम evening · रोज़ every day · रात को at night',
          ],
        },
      },
      { say: 'Time words come early, after the one who acts: मैं सुबह चाय पीता हूँ. “At night” is रात को; the little word को gets its own lesson in HIND 103.' },
      { phrase: { text: 'मैं सुबह चाय पीता हूँ।', say: 'maiṅ subah chāy pītā hūṅ · mai(n) su-beh chaa-y pee-taa hoo(n)', means: 'I drink tea in the morning. (a man)' } },
      { phrase: { text: 'मैं रोज़ हिंदी पढ़ती हूँ।', say: 'maiṅ roz hindī paṛhtī hūṅ · mai(n) roz hin-dee purh-tee hoo(n)', means: 'I study Hindi every day. (a woman)' } },
      { phrase: { text: 'वह स्कूल जाता है।', say: 'vah skūl jātā hai · voh skool jaa-taa hai', means: 'He goes to school.' } },
      { phrase: { text: 'हम शाम को रोटी खाते हैं।', say: 'ham shām ko roṭī khāte haiṅ · hum shaam ko roh-tee khaa-teh hai(n)', means: 'We eat flatbread in the evening.' } },
      { speak: { text: 'मैं सुबह चाय पीता हूँ।', say: 'maiṅ subah chāy pītā hūṅ · mai(n) su-beh chaa-y pee-taa hoo(n)', means: 'I drink tea in the morning. (a man)' } },
      { speak: { text: 'मैं रोज़ हिंदी पढ़ती हूँ।', say: 'maiṅ roz hindī paṛhtī hūṅ · mai(n) roz hin-dee purh-tee hoo(n)', means: 'I study Hindi every day. (a woman)' } },
      { speak: { text: 'मैं रात को सोता हूँ।', say: 'maiṅ rāt ko sotā hūṅ · mai(n) raat ko soh-taa hoo(n)', means: 'I sleep at night. (a man)' } },
      {
        say: 'To say “not,” put नहीं before the verb and drop हूँ: मैं चाय नहीं पीता. For questions, begin with क्या and keep the rest as it is.',
        board: {
          title: 'Not, and questions',
          lines: [
            'मैं चाय नहीं पीता।   I do not drink tea.',
            'मैं कॉफ़ी नहीं पीती।   I do not drink coffee. (a woman)',
            'क्या आप चाय पीते हैं?   Do you drink tea?',
            'जी हाँ, पीता हूँ।   Yes, I do. (a man)',
            'आप क्या करते हैं?   What do you do? (your work)',
          ],
        },
      },
      { say: 'Why does आप take पीते हैं, with ते and हैं, even for one person? Because आप is the polite plural. It is the rule behind आप कैसे हैं.' },
      {
        lab: {
          title: 'Talking tea at the chai stall',
          at: 2,
          intro: 'Come over to the chai stall. Raju wants to chat about your day, and about his own. Choose the verb ending that matches each person.',
          steps: [
            {
              do: 'Raju asks you a question',
              ask: 'He says “क्या आप चाय पीते हैं?” What is he asking?',
              replies: ['Do you drink tea?', 'Do you make tea?', 'Where is the tea?'],
              right: 0,
              why: 'क्या starts the question, चाय is tea, and पीते हैं is the polite “drink.” He asks whether you drink tea.',
            },
            {
              do: 'Answer yes, as a woman would',
              ask: 'Which answer would a woman give?',
              replies: ['जी हाँ, मैं पीता हूँ।', 'जी हाँ, मैं पीती हूँ।', 'जी हाँ, मैं पीते हूँ।'],
              right: 1,
              why: 'A woman uses -ती: पीती हूँ. -ता is for a man, and -ते never goes with हूँ.',
            },
            {
              do: 'Raju talks about his wife',
              ask: 'He says she makes tea: “मेरी पत्नी चाय ___ है।” (बनाना = to make)',
              replies: ['बनाता', 'बनाती', 'बनाते'],
              right: 1,
              why: 'His wife is a woman, so बनाती: बनाती है. The verb matches the one who does it.',
            },
            {
              do: 'He talks about the stall',
              ask: 'Raju and his sons make tea: “हम चाय ___ हैं।” Which fits?',
              replies: ['बनाती', 'बनाते', 'बनाता'],
              right: 1,
              why: 'हम and हैं take -ते: बनाते हैं. -ता is for one man, and -ती is for a woman.',
            },
            { do: 'Pay and say goodbye', see: 'Raju bows. “आप अच्छी हिंदी बोलते हैं!” (You speak good Hindi!) He says अच्छी, not अच्छा, because हिंदी is a feminine word. You step away, and his cup is empty in your hand.' },
          ],
          record: 'Write what you drink, eat and do every day in four Hindi sentences, with endings that match you.',
          after: 'You chatted about daily life. Everything in it was a verb, an ending and the right “is.”',
        },
      },
      {
        check: {
          ask: 'Which sentence would a woman say about herself?',
          replies: ['मैं रोज़ पढ़ता हूँ।', 'मैं रोज़ पढ़ती हूँ।', 'मैं रोज़ पढ़ते हूँ।', 'मैं रोज़ पढ़ता हैं।'],
          right: 1,
          why: 'A woman uses -ती and हूँ: पढ़ती हूँ. -ता is for a man, and हैं does not go with मैं.',
        },
      },
      {
        check: {
          ask: 'How does a man say “I do not drink coffee”?',
          replies: ['मैं कॉफ़ी नहीं पीती।', 'मैं कॉफ़ी पीता हूँ।', 'मैं कॉफ़ी नहीं पीता।'],
          right: 2,
          why: 'नहीं goes before the verb and हूँ is dropped. The first answer is what a woman would say, and the second is “I drink.”',
        },
      },
      {
        check: {
          ask: 'Why does क्या आप चाय पीते हैं? use ते and हैं for one person?',
          replies: ['आप, the polite “you,” takes the plural', 'Because tea is plural', 'Because the verb is feminine'],
          right: 0,
          why: 'आप is the polite “you” and takes plural forms, ते and हैं, even for one person. It shows respect.',
        },
      },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): I drink tea. (a man)', accept: ['मैं चाय पीता हूँ', 'मैं चाय पीता हूं', ...spell(['main', 'mai', 'mein'], ['chai', 'chay', 'chaay'], ['peeta', 'pita', 'peetaa', 'pitaa'], ['hoon', 'hun', 'hu'])], hint: 'main chai … hoon' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): I go to school. (a woman)', accept: ['मैं स्कूल जाती हूँ', 'मैं स्कूल जाती हूं', ...spell(['main', 'mai', 'mein'], ['school', 'skool', 'skul'], ['jati', 'jaati', 'jatee', 'jaatee'], ['hoon', 'hun', 'hu'])], hint: 'main … jaati hoon' } },
      { translate: { ask: 'Write in Hindi (Devanagari or romanization): He eats flatbread.', accept: ['वह रोटी खाता है', 'वो रोटी खाता है', ...spell(['vah', 'voh', 'woh', 'wo', 'vo'], ['roti', 'rotee'], ['khata', 'khaata', 'khaataa'], ['hai', 'hay'])], hint: 'voh roti … hai' } },
      { listen: { text: 'वह सुबह चाय नहीं पीती।', ask: 'What did she say?', replies: ['She does not drink tea in the morning', 'She drinks tea in the morning', 'He does not drink tea'], right: 0, why: 'नहीं is “not,” and पीती is feminine, so it is about a woman. सुबह is the morning.' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write six sentences about your own day in Hindi, with endings that match you, and one with नहीं.',
          example: 'मैं सुबह उठता हूँ। मैं चाय पीता हूँ। मैं रोज़ हिंदी पढ़ता हूँ। मैं रात को सोता हूँ। मैं कॉफ़ी नहीं पीता।',
        },
      },
      { say: 'That is HIND 102. You can read the script, name people and things, and talk about your family and your day. Next: getting things done in Hindi.' },
    ],
    recap: [
      'The habitual present: drop ना from the verb, add -ता, -ती or -ते, and finish with हूँ, है or हैं.',
      'The ending matches who does it: पीता हूँ (a man), पीती हूँ (a woman), पीते हैं (we or they, men or mixed; आप to a man), पीती हैं (women).',
      'Time words come early, just after the one who acts: सुबह, शाम, रोज़, and रात को.',
      '“Not” is नहीं before the verb, with हूँ usually dropped. Questions begin with क्या.',
    ],
    words: [
      { term: 'उठना (uṭhnā)', means: 'to get up', say: 'ut-naa, the t curled, with a puff of air' },
      { term: 'सोना (sonā)', means: 'to sleep', say: 'soh-naa' },
      { term: 'खाना (khānā)', means: 'to eat; food', say: 'khaa-naa' },
      { term: 'पीना (pīnā)', means: 'to drink', say: 'pee-naa' },
      { term: 'जाना (jānā)', means: 'to go', say: 'jaa-naa' },
      { term: 'पढ़ना (paṛhnā)', means: 'to read; to study', say: 'purh-naa' },
      { term: 'करना (karnā)', means: 'to do', say: 'kur-naa' },
      { term: 'सुबह (subah)', means: 'morning', say: 'su-beh' },
      { term: 'शाम (shām)', means: 'evening', say: 'shaam' },
      { term: 'रोज़ (roz)', means: 'every day', say: 'roz' },
      { term: 'पीता हूँ / पीती हूँ (pītā hūṅ / pītī hūṅ)', means: 'I drink (man / woman)', say: 'pee-taa hoo(n) / pee-tee hoo(n)' },
      { term: 'नहीं पीता (nahīṅ pītā)', means: 'I do not drink (a man)', say: 'nuh-hee(n) pee-taa' },
    ],
    homework: {
      deed: 'Describe your day to someone in six Hindi sentences',
      how: 'Write six sentences about your usual day: when you get up, what you eat and drink, where you go, what you read or study, when you sleep, and one thing you do not do. Check each ending against your own gender. Read them aloud, and say them to a real person if you can.',
    },
  },
];

export const EXAM = [
  {
    ask: 'How do you read the word स्कूल, “school”?',
    replies: ['su-kool', 'skool', 'sa-kul', 'ku-sal'],
    right: 1,
    why: 'स and क join with no vowel between them, so the word begins with sk: skūl. It is not su-kool.',
  },
  {
    ask: 'What does the dot over the letters in मैं and हैं do?',
    replies: ['It hums the vowel through the nose', 'It makes the vowel long', 'It silences the vowel', 'It turns the word into a question'],
    right: 0,
    why: 'ं, the anusvāra, is a nasal hum. मैं is maiṅ and हैं is haiṅ. Do not close the n with your tongue.',
  },
  {
    ask: 'Which letter says z, as in ज़रूर, “certainly”?',
    replies: ['ज', 'ज़', 'झ', 'ड़'],
    right: 1,
    why: 'The dot below turns ज (j) into ज़ (z). झ is a breathy j, and ड़ is a flap.',
  },
  {
    ask: 'Which of these nouns is feminine?',
    replies: ['पानी', 'दूध', 'घर', 'किताब'],
    right: 3,
    why: 'किताब is feminine. पानी, दूध and घर are masculine. Gender is learned with the word.',
  },
  {
    ask: 'Complete the sentence: ये लड़के ___. (These are boys.)',
    replies: ['है', 'हूँ', 'हैं', 'हो'],
    right: 2,
    why: 'More than one means हैं. है is for one thing, हूँ goes only with मैं, and हो goes with तुम.',
  },
  {
    ask: 'Meena is a girl. How does she say “my brother is a student”?',
    replies: ['मेरी भाई विद्यार्थी है।', 'मेरा भाई विद्यार्थी है।', 'मेरे भाई विद्यार्थी हूँ।', 'मेरी भाई विद्यार्थी हैं।'],
    right: 1,
    why: 'मेरा follows भाई, which is masculine, not Meena. हूँ goes only with मैं, so the verb is है.',
  },
  {
    ask: 'How do you say “Meena’s brother”?',
    replies: ['मीना की भाई', 'मीना भाई का', 'मीना का भाई', 'भाई का मीना'],
    right: 2,
    why: 'The owner comes first, then का, then the thing owned. भाई is masculine, so का. The owner’s gender does not matter.',
  },
  {
    ask: 'A woman says she goes to school every day. Which sentence does she say?',
    replies: ['मैं रोज़ स्कूल जाता हूँ।', 'मैं रोज़ स्कूल जाते हूँ।', 'मैं रोज़ स्कूल जाती हूँ।', 'मैं रोज़ स्कूल जाती है।'],
    right: 2,
    why: 'A woman’s verb ends in -ती, and मैं takes हूँ: जाती हूँ. -ता is for a man.',
  },
  {
    ask: 'You politely ask a man if he drinks tea: क्या आप चाय ___ हैं?',
    replies: ['पीता', 'पीती', 'पीना', 'पीते'],
    right: 3,
    why: 'आप takes the polite plural: पीते हैं. पीता and पीती are singular, and पीना is only the dictionary form.',
  },
  {
    ask: 'How does a man say “I do not eat flatbread”?',
    replies: ['मैं रोटी नहीं खाता।', 'मैं रोटी नहीं खाती।', 'मैं नहीं रोटी खाते।', 'मैं रोटी खाता नहीं हैं।'],
    right: 0,
    why: 'नहीं goes before the verb, and हूँ is usually dropped. खाता is for a man, and खाती is for a woman.',
  },
];
