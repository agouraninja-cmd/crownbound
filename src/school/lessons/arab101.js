// ARAB 101 — First Words & the Arabic Alphabet. Professor Rania Sabbagh, the
// Alif Room in the Jasmine Court. The first Arabic class: the greetings and
// their replies (heard and said before any letter is read), then the script —
// written right to left, the letters in their families (ب ت ث · ج ح خ · د ذ ·
// ر ز), the rest of the 28 and the sounds from deep in the throat, and last
// the three long vowels ا و ي and the first sentence, "my name is …".
// Teaching conventions: Modern Standard Arabic (فصحى), the Arabic taught in
// schools and heard on the news. Phrases are shown with their short-vowel
// marks, which help a learner (and the voice), though ordinary texts leave
// them out. A romanization is given first, then a plain-letter respelling:
// ā ī ū are the long vowels, ḥ the breathy h, ʿ the ʿayn, ’ the hamza, kh,
// gh and sh single sounds. Letters here are STAND-ALONE shapes; how they join
// inside a word is ARAB 102. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab101-1',
    title: 'Greetings and replies: السلام عليكم, مرحبًا, شكرًا',
    minutes: 12,
    goals: [
      'Greet someone and answer a greeting, morning and evening',
      'Ask “How are you?” and answer it',
      'Say thanks, you’re welcome and goodbye',
    ],
    steps: [
      {
        say: 'مرحبًا, and welcome to the Alif Room. I’m Professor Sabbagh. My father painted shop signs, so letters are how I learned to see. First, though: sounds.',
        board: {
          title: 'ARAB 101 · Greetings first',
          lines: [
            'Today we speak. The letters come next lesson.',
            'You will see Arabic script; don’t try to read it yet.',
            'Under each phrase: its sounds in plain letters',
            'ā = a long “ah”   ī = long “ee”   ū = long “oo”',
            'Tiny marks on the letters are short vowels (ARAB 102)',
          ],
        },
      },
      { say: 'The Arabic taught in every school, and used in the news and in books, is called Modern Standard Arabic. That is the Arabic of this class.' },
      { say: 'Arabic is spoken from Morocco to Iraq, and across that world these first words are understood. Learn the greeting and you can open most conversations.' },
      {
        say: 'The greeting means “peace be upon you.” You say it to one person or to many, and it is answered by turning it around.',
        board: {
          title: 'The greeting and its reply',
          lines: [
            'السَّلَامُ عَلَيْكُمْ   as-salāmu ʿalaykum',
            '“Peace be upon you.”',
            'وَعَلَيْكُمُ السَّلَامُ   wa ʿalaykumu s-salām',
            '“And upon you, peace.”',
          ],
        },
      },
      { phrase: { text: 'السَّلَامُ عَلَيْكُمْ', say: 'as-salāmu ʿalaykum · as-sa-LAA-moo a-LAY-koom', means: 'Peace be upon you (hello)' } },
      { phrase: { text: 'وَعَلَيْكُمُ السَّلَامُ', say: 'wa ʿalaykumu s-salām · wa a-LAY-koo-mus sa-LAAM', means: 'And upon you, peace (the reply)' } },
      { say: 'Hear the “ʿ” in ʿalaykum? That is the ʿayn, a sound deep in the throat. We give it a whole lesson later. For now, say a clean “a” and keep going.' },
      { speak: { text: 'السَّلَامُ عَلَيْكُمْ', say: 'as-salāmu ʿalaykum · as-sa-LAA-moo a-LAY-koom', means: 'Peace be upon you' } },
      { speak: { text: 'وَعَلَيْكُمُ السَّلَامُ', say: 'wa ʿalaykumu s-salām · wa a-LAY-koo-mus sa-LAAM', means: 'And upon you, peace' } },
      { say: 'Salām, the word for peace, has a cousin in Hebrew: shalom. Arabic and Hebrew are related languages, as Spanish and Italian are.' },
      {
        say: 'A lighter greeting works everywhere: مرحبًا. Reply with the same word, or with أهلًا, “welcome.”',
        board: {
          title: 'Lighter greetings',
          lines: [
            'مَرْحَبًا   marḥaban — hello',
            'أَهْلًا   ahlan — hi, welcome',
            'أَهْلًا وَسَهْلًا   ahlan wa-sahlan — welcome!',
          ],
        },
      },
      { phrase: { text: 'مَرْحَبًا', say: 'marḥaban · mar-HA-ban (the H is breathy)', means: 'Hello' } },
      { phrase: { text: 'أَهْلًا وَسَهْلًا', say: 'ahlan wa-sahlan · AH-lan wa SAH-lan', means: 'Welcome!' } },
      { speak: { text: 'مَرْحَبًا', say: 'marḥaban · mar-HA-ban', means: 'Hello' } },
      {
        check: {
          ask: 'A neighbor says to you: السَّلَامُ عَلَيْكُمْ. What is the natural answer?',
          replies: ['شُكْرًا (shukran)', 'مَعَ السَّلَامَة (maʿa s-salāma)', 'وَعَلَيْكُمُ السَّلَامُ (wa ʿalaykumu s-salām)', 'نَعَم (naʿam)'],
          right: 2,
          why: 'A greeting of peace is returned with peace: “and upon you, peace.” Shukran is thanks, maʿa s-salāma is goodbye, and naʿam means yes.',
        },
      },
      {
        lab: {
          title: 'Greetings at the spice stall',
          at: 2,
          intro: 'Come over to the spice stall. Abu Karim greets everyone who stops, and he is patient with learners. Answer him.',
          steps: [
            { do: 'Step up to the stall', see: 'Abu Karim looks up from his brass scales, one hand on his chest, and says: “السَّلَامُ عَلَيْكُمْ!” He waits with a smile.' },
            {
              do: 'Answer his greeting',
              ask: 'What do you say back?',
              replies: ['وَعَلَيْكُمُ السَّلَامُ (wa ʿalaykumu s-salām)', 'مَعَ السَّلَامَة (maʿa s-salāma)', 'عَفْوًا (ʿafwan)'],
              right: 0,
              why: 'You return the wish: “and upon you, peace.” He nods; the conversation can begin.',
            },
            { do: 'Wait for his next line', see: 'It is morning in the market, so he adds: “صَبَاحُ الخَيْر!” — literally “morning of goodness.” The stall smells of cardamom and coffee.' },
            {
              do: 'Answer the morning greeting',
              ask: 'The reply to صَبَاحُ الخَيْر is صَبَاحُ النُّور (ṣabāḥ an-nūr). What does it mean?',
              replies: ['Good evening', 'Morning of light', 'Goodbye for now'],
              right: 1,
              why: 'Nūr is light. Each greeting is answered with a better one: “morning of goodness” gets “morning of light.”',
            },
            { do: 'Ask for a pinch of saffron and thank him', see: 'He weighs it, folds it into a twist of paper and says “عَفْوًا” — you’re welcome — pleased that you said شُكْرًا first.' },
          ],
          record: 'Write the greeting and its reply in letters you know, and one person you could greet that way this week.',
          after: 'That was a real market exchange. People in the Arab world will love it that you tried.',
        },
      },
      {
        say: 'In the evening it is مَسَاءُ الخَيْر, “evening of goodness,” answered by مَسَاءُ النُّور. Same pattern, better reply.',
        board: {
          title: 'By the clock',
          lines: [
            'صَبَاحُ الخَيْر   ṣabāḥ al-khayr — good morning',
            'صَبَاحُ النُّور   ṣabāḥ an-nūr — (reply)',
            'مَسَاءُ الخَيْر   masāʾ al-khayr — good evening',
            'مَسَاءُ النُّور   masāʾ an-nūr — (reply)',
          ],
        },
      },
      { phrase: { text: 'صَبَاحُ الخَيْر', say: 'ṣabāḥ al-khayr · sa-BAAH al-KHAYR', means: 'Good morning' } },
      { speak: { text: 'مَسَاءُ الخَيْر', say: 'masāʾ al-khayr · ma-SAA-al KHAYR', means: 'Good evening' } },
      {
        say: 'To ask how someone is, say كَيْفَ حَالُكَ؟ to a man and كَيْفَ حَالُكِ؟ to a woman. Only the last sound changes: -ka or -ki.',
        board: {
          title: 'How are you?',
          lines: [
            'كَيْفَ حَالُكَ؟   kayfa ḥāluka — to a man',
            'كَيْفَ حَالُكِ؟   kayfa ḥāluki — to a woman',
            'بِخَيْر   bi-khayr — fine',
            'الحَمْدُ لِلَّه   al-ḥamdu lillāh — thank God',
            'وَأَنْتَ؟ / وَأَنْتِ؟   wa-anta / wa-anti — and you?',
          ],
        },
      },
      { phrase: { text: 'كَيْفَ حَالُكَ؟', say: 'kayfa ḥāluka · KAY-fa HAA-loo-ka', means: 'How are you? (to a man)' } },
      { phrase: { text: 'بِخَيْر، الحَمْدُ لِلَّه', say: 'bi-khayr, al-ḥamdu lillāh · bi-KHAYR, al-HAM-doo lil-LAAH', means: 'Fine, thank God' } },
      { speak: { text: 'كَيْفَ حَالُكِ؟', say: 'kayfa ḥāluki · KAY-fa HAA-loo-kee', means: 'How are you? (to a woman)' } },
      { speak: { text: 'بِخَيْر، الحَمْدُ لِلَّه', say: 'bi-khayr, al-ḥamdu lillāh · bi-KHAYR, al-HAM-doo lil-LAAH', means: 'Fine, thank God' } },
      { say: 'People of every background say الحمد لله as an everyday “I’m well, thank goodness.” You will hear it before almost any answer about health.' },
      {
        say: 'Now the three you will use daily: thanks, you’re welcome, goodbye.',
        board: {
          title: 'Thanks and goodbye',
          lines: [
            'شُكْرًا   shukran — thank you',
            'عَفْوًا   ʿafwan — you’re welcome',
            'مَعَ السَّلَامَة   maʿa s-salāma — goodbye',
            'إِلَى اللِّقَاء   ilā l-liqāʾ — see you',
          ],
        },
      },
      { phrase: { text: 'شُكْرًا', say: 'shukran · SHOOK-ran', means: 'Thank you' } },
      { phrase: { text: 'مَعَ السَّلَامَة', say: 'maʿa s-salāma · MA-a s-sa-LAA-ma', means: 'Goodbye (with peace)' } },
      { speak: { text: 'شُكْرًا', say: 'shukran · SHOOK-ran', means: 'Thank you' } },
      { translate: { ask: 'Write “thank you” in Arabic (letters or romanization).', accept: ['شكرا', 'شُكْرًا', 'shukran', 'shokran', 'shukraan'], hint: 'shuk…' } },
      { translate: { ask: 'Write “goodbye” in Arabic: “with peace.”', accept: ['مع السلامة', 'مع السلامه', 'مَعَ السَّلَامَة', 'maʿa salama', 'ma3a as-salama', 'maa assalama', 'maa salama', 'ma salama', 'maa as-salama', 'ma3a salama', 'maa s-salama'], hint: 'it starts with ma…' } },
      {
        listen: {
          text: 'مَسَاءُ الخَيْر',
          ask: 'When would someone say this to you?',
          replies: ['When you arrive in the morning', 'When you meet in the evening', 'When you leave a shop'],
          right: 1,
          why: 'Masāʾ is evening. “Masāʾ al-khayr” is the evening greeting, answered by “masāʾ an-nūr.”',
        },
      },
      {
        check: {
          ask: 'You pass a woman friend in the morning. Which is right: a greeting, then a question for her?',
          replies: ['صَبَاحُ الخَيْر، كَيْفَ حَالُكِ؟', 'مَسَاءُ الخَيْر، كَيْفَ حَالُكَ؟', 'مَعَ السَّلَامَة، شُكْرًا', 'عَفْوًا، كَيْفَ حَالُكَ؟'],
          right: 0,
          why: 'Morning needs ṣabāḥ al-khayr, and a woman is asked with -ki: ḥāluki. The second says “evening” and uses the man’s -ka.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the greeting pairs in romanization: a greeting and its reply, for hello, morning and evening.',
          example: 'as-salāmu ʿalaykum / wa ʿalaykumu s-salām; ṣabāḥ al-khayr / ṣabāḥ an-nūr; masāʾ al-khayr / masāʾ an-nūr',
        },
      },
      { say: 'Next time we sit down with the reed pen and meet the first letters. Today you can already open a conversation. Well done.' },
    ],
    recap: [
      'السلام عليكم is answered with وعليكم السلام: the reply returns the wish.',
      'Morning and evening each have a greeting (الخير) answered by a better one (النور).',
      'كيف حالك؟ ends -ka to a man, -ki to a woman; reply بخير, الحمد لله and ask back وأنت؟',
      'Say شكرًا for thanks, عفوًا for you’re welcome, مع السلامة for goodbye.',
    ],
    words: [
      { term: 'السَّلَامُ عَلَيْكُمْ (as-salāmu ʿalaykum)', means: 'peace be upon you; hello', say: 'as-sa-LAA-moo a-LAY-koom' },
      { term: 'وَعَلَيْكُمُ السَّلَامُ (wa ʿalaykumu s-salām)', means: 'and upon you, peace (reply)', say: 'wa a-LAY-koo-mus sa-LAAM' },
      { term: 'مَرْحَبًا (marḥaban)', means: 'hello', say: 'mar-HA-ban' },
      { term: 'أَهْلًا وَسَهْلًا (ahlan wa-sahlan)', means: 'welcome', say: 'AH-lan wa SAH-lan' },
      { term: 'صَبَاحُ الخَيْر (ṣabāḥ al-khayr)', means: 'good morning', say: 'sa-BAAH al-KHAYR' },
      { term: 'مَسَاءُ الخَيْر (masāʾ al-khayr)', means: 'good evening', say: 'ma-SAA-al KHAYR' },
      { term: 'كَيْفَ حَالُكَ؟ (kayfa ḥāluka)', means: 'how are you? (to a man)', say: 'KAY-fa HAA-loo-ka' },
      { term: 'بِخَيْر (bi-khayr)', means: 'fine, well', say: 'bi-KHAYR' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHOOK-ran' },
      { term: 'عَفْوًا (ʿafwan)', means: 'you’re welcome', say: 'AF-wan' },
      { term: 'مَعَ السَّلَامَة (maʿa s-salāma)', means: 'goodbye', say: 'MA-a s-sa-LAA-ma' },
    ],
    homework: {
      deed: 'Greet three people in Arabic, aloud, today',
      how: 'Greet a real Arabic speaker, a classmate, or just say it to the mirror: السلام عليكم and the reply, then صباح الخير or مساء الخير with its answer, then شكرًا. Say each pair out loud three times.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab101-2',
    title: 'Right to left: the letter families ب ت ث, ج ح خ, د ذ, ر ز',
    minutes: 14,
    goals: [
      'Write and read in the right direction, from right to left',
      'Tell apart letters that share a shape and differ by dots',
      'Say ب ت ث ج ح خ د ذ ر ز and the long ā of ا',
    ],
    steps: [
      {
        say: 'Today the script. Arabic goes from right to left, so start at the right edge of the page. Your eyes will learn it in a day or two.',
        board: {
          title: 'ARAB 101 · The first letters',
          lines: [
            'Arabic runs right to left ←',
            '28 letters, no capitals',
            'Letters come in families: the same shape, different dots',
            'Dots belong to the letter. Never skip them.',
          ],
        },
      },
      { say: 'Notice that numbers still run left to right, even in an Arabic sentence. Only the letters flow the other way.' },
      {
        say: 'Meet the first family. The shape is a shallow boat. A dot underneath: ب. Two dots above: ت. Three dots above: ث.',
        board: {
          title: 'Family 1: the boat',
          lines: [
            'ب   bā’   b   one dot below',
            'ت   tā’   t   two dots above',
            'ث   thā’   th as in “think”   three dots above',
          ],
        },
      },
      { phrase: { text: 'ب   ت   ث', say: 'bā’  tā’  thā’ · baa, taa, thaa', means: 'the boat family: b, t, th' } },
      { speak: { text: 'ب   ت   ث', say: 'bā’  tā’  thā’ · baa, taa, thaa', means: 'b, t, th' } },
      {
        say: 'Next, the hook family: ج has a dot inside the hook, ح has none, خ has a dot above. Three letters, one outline.',
        board: {
          title: 'Family 2: the hook',
          lines: [
            'ج   jīm   j as in “jam”   dot inside',
            'ح   ḥā’   a breathy h   no dot',
            'خ   khā’   kh as in Scottish “loch”   dot above',
          ],
        },
      },
      { phrase: { text: 'ج   ح   خ', say: 'jīm  ḥā’  khā’ · jeem, HAA, KHAA', means: 'the hook family: j, ḥ, kh' } },
      { say: 'The ح has no English twin. It is an h made tight, down in the throat, like a hot whispered sigh with a little friction. Not a soft h.' },
      { speak: { text: 'ج   ح   خ', say: 'jīm  ḥā’  khā’ · jeem, HAA, KHAA', means: 'j, ḥ, kh' } },
      {
        lab: {
          title: 'Drawing the boat and the hook',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin will show you how a pen is held, and you draw your first letters right to left.',
          steps: [
            { do: 'Take the reed pen from Yasmin', see: 'The reed is cut at a slant. Yasmin sets your hand at the right side of the sheet and says: “مِنَ اليَمِينِ إِلَى اليَسَار.” From the right to the left.' },
            {
              do: 'Draw the boat; add one dot below',
              ask: 'Which letter did you write?',
              replies: ['ت (two dots above)', 'ب (one dot below)', 'ث (three dots above)'],
              right: 1,
              why: 'One dot below the boat is ب (bā’). The dot is part of the letter: move it above and it is a different letter.',
            },
            {
              do: 'Same boat; add two dots on top',
              ask: 'Now which letter is it?',
              replies: ['ث (thā’)', 'ب (bā’)', 'ت (tā’)'],
              right: 2,
              why: 'Two dots above is ت (tā’), the t sound. Three dots would make it ث, th as in “think.”',
            },
            {
              do: 'Draw the hook; put a dot above it',
              ask: 'Which hook letter has a dot above and sounds like “loch”?',
              replies: ['ج (jīm)', 'خ (khā’)', 'ح (ḥā’)'],
              right: 1,
              why: 'The dot above is خ (khā’). With the dot inside the hook it is ج, with none it is ح.',
            },
            { do: 'Look at your page', see: 'Yasmin holds it up: “خَطُّكَ جَمِيل!” Your handwriting is beautiful. Every dot is where it belongs, and the page reads from right to left.' },
          ],
          record: 'Draw the six letters ب ت ث ج ح خ from memory. Check each dot.',
          after: 'The dots do the work. In a real word, a missing dot changes the word, so draw them every time.',
        },
      },
      { say: 'One habit from the calligraphers: draw the body of the letters first and add the dots last. Dots are the finishing touch, and the easiest to forget.' },
      {
        say: 'Two small families now. د and ذ share a little corner, and ذ has a dot above. ر and ز share a hook that dips below the line, and ز has a dot.',
        board: {
          title: 'Families 3 and 4',
          lines: [
            'د   dāl   d        ذ   dhāl   th as in “this”',
            'ر   rā’   r (a quick tap of the tongue)',
            'ز   zāy   z   the r-shape with a dot above',
            'ا   alif   a long ā (the first letter)',
          ],
        },
      },
      { phrase: { text: 'د   ذ   ر   ز', say: 'dāl  dhāl  rā’  zāy · daal, dhaal, raa, zaay', means: 'd, th (this), r, z' } },
      { say: 'The r is a quick tap of the tongue behind the teeth, like the middle of “butter” said fast in American English. Not the English r.' },
      { speak: { text: 'د   ذ   ر   ز', say: 'dāl  dhāl  rā’  zāy · daal, dhaal, raa, zaay', means: 'd, th (this), r, z' } },
      { say: 'Say the names, too, not only the sounds: bā’, tā’, thā’, jīm, ḥā’, khā’. Arab children learn them in this order, almost like a song.' },
      { say: 'And ا, alif, is the first letter. It is not a consonant: it is a long ā. Put it between letters and you can already read words.' },
      {
        say: 'Spell it out, right to left, and you can read these words. I give each letter apart; real handwriting joins them, which is the next class.',
        board: {
          title: 'Words from the first ten',
          lines: [
            'ب + ا + ب   بَاب   bāb — door',
            'ت + ا + ج   تَاج   tāj — crown',
            'د + ا + ر   دَار   dār — house',
            'ج + ز + ر   جَزَر   jazar — carrots',
            'ب + ا + ر + د   بَارِد   bārid — cold',
          ],
        },
      },
      { phrase: { text: 'تَاج', say: 'tāj · taaj', means: 'crown' } },
      { phrase: { text: 'جَزَر', say: 'jazar · JA-zar', means: 'carrots' } },
      { speak: { text: 'بَاب', say: 'bāb · baab', means: 'door' } },
      { speak: { text: 'دَار', say: 'dār · daar', means: 'house, home' } },
      {
        check: {
          ask: 'The word ب + ا + ر + د reads from the right. Which word is it, with that order of sounds?',
          replies: ['dārib', 'bārid (cold)', 'rābid', 'dabir'],
          right: 1,
          why: 'Letters are read right to left in the order b, ā, r, d: bārid, “cold.” The other choices change the order.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “door.”', accept: ['باب', 'بَاب', 'bab', 'baab', 'bāb'], hint: 'b — long a — b' } },
      { translate: { ask: 'Write in Arabic or romanization: “crown.”', accept: ['تاج', 'تَاج', 'taj', 'taaj', 'tāj'], hint: 'it starts with the two-dots-above boat' } },
      {
        listen: {
          text: 'خَاء',
          ask: 'You hear the letter’s name. Which letter is it?',
          replies: ['ج (the hook with a dot inside)', 'ح (the hook with no dot)', 'خ (the hook with a dot above)'],
          right: 2,
          why: 'Khā’ starts with the scratchy sound of “loch,” and the hook has its dot above: خ.',
        },
      },
      {
        check: {
          ask: 'Which letter is the “boat” with three dots above it?',
          replies: ['ت', 'ب', 'ث', 'ن'],
          right: 2,
          why: 'Three dots above is ث (thā’). ت has two dots above and ب has one dot below. ن looks like a bowl, but it is another letter.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you tell ب, ت and ث apart, and which way do you read them in a word?',
          look: ['dot', 'below', 'above', 'right', 'left'],
          model: 'They share one boat shape. ب has one dot below, ت has two above and ث has three above. Words are read from the right to the left.',
        },
      },
      { say: 'You now know eleven letters, alif included, and five words. Next: the other seventeen, and the throat sounds that make Arabic Arabic.' },
    ],
    recap: [
      'Arabic is written and read right to left; the letters have no capitals.',
      'Letters in a family share an outline and differ only by dots: ب ت ث, ج ح خ, د ذ, ر ز.',
      'ح is a breathy h, خ is the “ch” of “loch,” ذ is the “th” of “this,” ث the “th” of “think.”',
      'ا (alif) is a long ā, so بَاب is b-ā-b, read right to left.',
    ],
    words: [
      { term: 'ب (bā’)', means: 'the letter b: one dot below', say: 'baa' },
      { term: 'ت (tā’)', means: 'the letter t: two dots above', say: 'taa' },
      { term: 'ث (thā’)', means: 'the letter th (think): three dots above', say: 'thaa' },
      { term: 'ج (jīm)', means: 'the letter j: a dot inside the hook', say: 'jeem' },
      { term: 'ح (ḥā’)', means: 'the breathy h: no dot', say: 'HAA' },
      { term: 'خ (khā’)', means: 'the letter kh (loch): a dot above', say: 'KHAA' },
      { term: 'بَاب (bāb)', means: 'door', say: 'baab' },
      { term: 'تَاج (tāj)', means: 'crown', say: 'taaj' },
      { term: 'دَار (dār)', means: 'house, home', say: 'daar' },
      { term: 'جَزَر (jazar)', means: 'carrots', say: 'JA-zar' },
    ],
    homework: {
      deed: 'Write ب ت ث ج ح خ د ذ ر ز five times each, right to left',
      how: 'On lined paper, start at the right edge. Write each of the ten letters five times, with its dots, and say its sound as you draw it. Then write بَاب, تَاج and دَار from memory and read them aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab101-3',
    title: 'The rest of the 28, and sounds from deep in the throat',
    minutes: 14,
    goals: [
      'Name and say the other seventeen letters',
      'Say ح خ ع غ ق and the “heavy” letters ص ض ط ظ',
      'Tell apart pairs like كلب (dog) and قلب (heart)',
    ],
    steps: [
      {
        say: 'You have eleven letters, alif too. Seventeen to go; ten sound close to English and come in minutes. The rest are the interesting part.',
        board: {
          title: 'ARAB 101 · The rest of the 28',
          lines: [
            'Easy: ف f · ك k · ل l · م m · ن n · ه h · و w · ي y · س s · ش sh',
            'Heavy: ص ض ط ظ  (said deep, with a full mouth)',
            'Throat: ح خ ع غ ق',
          ],
        },
      },
      {
        say: 'Start with the friends. س is s, ش is sh with three dots above. ف is f, ك is k, ل is l, م is m, ن is n. These behave.',
        board: {
          title: 'Letters like English',
          lines: [
            'س sīn s   ·   ش shīn sh (three dots)',
            'ف fā’ f   ·   ك kāf k   ·   ل lām l',
            'م mīm m   ·   ن nūn n   ·   ه hā’ h (a light h)',
            'و wāw w   ·   ي yā’ y (two dots below)',
          ],
        },
      },
      { phrase: { text: 'س   ش   ف   ك   ل   م   ن', say: 'sīn shīn fā’ kāf lām mīm nūn · seen, sheen, faa, kaaf, laam, meem, noon', means: 'seven letters like English' } },
      { speak: { text: 'س   ش   ف   ك   ل   م   ن', say: 'sīn shīn fā’ kāf lām mīm nūn · seen, sheen, faa, kaaf, laam, meem, noon', means: 'sīn, shīn, fā’, kāf, lām, mīm, nūn' } },
      { say: 'Two more: ه is a light h, as in “hat,” and و and ي are w and y. They also make vowels; we do that in lesson 4.' },
      {
        say: 'Now the heavy letters. Four of them are the plain sounds said deep: ص is a heavy s, ض a heavy d, ط a heavy t, ظ a heavy th. Pull the tongue back.',
        board: {
          title: 'The heavy four',
          lines: [
            'ص ṣād = heavy س      ض ḍād = heavy د',
            'ط ṭā’ = heavy ت      ظ ẓā’ = heavy ذ',
            'Pull the back of the tongue back; the mouth rounds',
            'The vowel after them sounds darker too',
          ],
        },
      },
      { say: 'These heavy letters give Arabic its deep sound. Do not worry about perfect. People will understand you and be glad you tried.' },
      { phrase: { text: 'ص   ض   ط   ظ', say: 'ṣād  ḍād  ṭā’  ẓā’ · saad, daad, taa, thaa (all deep)', means: 'the four heavy letters' } },
      { say: 'Try it: say “sad,” then say it with your tongue pulled back, as if there were a hot potato in your mouth. That is ص. Hear how the a goes dark.' },
      { speak: { text: 'ص   ض   ط   ظ', say: 'ṣād  ḍād  ṭā’  ẓā’ · saad, daad, taa, thaa', means: 'heavy s, d, t, th' } },
      {
        lab: {
          title: 'Throat sounds at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Hold your palm in front of your mouth. We will feel the difference between sounds that look close.',
          steps: [
            { do: 'Say ه, then ح, palm in front of your mouth', see: 'ه is a light puff, like the h of “hat.” ح is tighter: the breath is squeezed in the throat, with a little friction, like a hot sigh.' },
            { do: 'Say ع, the ʿayn', see: 'Squeeze the throat as if lifting something heavy and say “aaa.” Your voice is on, a bit strained. It is the ح with a voice. No English letter matches it.' },
            { do: 'Say غ, then خ', see: 'غ is the sound of gargling, voiced, like a French r. خ is the same with no voice: the “ch” of Scottish “loch.” Touch your throat: غ hums.' },
            {
              do: 'Say كَلْب, then قَلْب',
              ask: 'ك is a k at the front. ق (qāf) is a k pulled to the back of the throat. Which one is كَلْب (kalb), “dog”?',
              replies: ['The one with the front k, ك', 'The one with the back k, ق', 'Both are “dog”'],
              right: 0,
              why: 'كَلْب with a front k is “dog.” قَلْب, with qāf, is “heart.” One small sound, two different words.',
            },
            {
              do: 'Read the first letter of خُبْز (khubz), bread',
              ask: 'Which letter starts the word خُبْز?',
              replies: ['ح (no dot)', 'ج (a dot inside)', 'خ (dot above)'],
              right: 2,
              why: 'Bread begins with خ: khubz. In ح, the h-sound, there is no dot. Dots change the word.',
            },
          ],
          record: 'Describe in your own words where in your throat ه, ح, ع and غ are made.',
          after: 'Nobody gets these in one afternoon. They come from repeating them every day. Your throat will learn them.',
        },
      },
      {
        say: 'Last of the family: ع and غ look alike, and غ has a dot above. ف has one dot above; ق has two. Dots again.',
        board: {
          title: 'The throat and back-of-mouth letters',
          lines: [
            'ع ʿayn (squeezed throat)   غ ghayn (gargle)',
            'ف fā’ one dot above   ق qāf two dots above',
            'ق q: a k from the back of the throat',
            'ء hamza: a catch in the throat, “uh-oh”',
          ],
        },
      },
      { phrase: { text: 'ع   غ   ق   ء', say: 'ʿayn  ghayn  qāf  hamza · ayn, ghayn, qaaf, hamza', means: 'ʿayn, ghayn, qāf, hamza' } },
      { say: 'The 29th sign is ء, the hamza: the catch in the middle of “uh-oh.” It is not counted among the 28 letters, but it is on every page.' },
      { speak: { text: 'ع   غ   ق', say: 'ʿayn  ghayn  qāf · ayn, ghayn, qaaf', means: 'ʿayn, ghayn, qāf' } },
      { say: 'A note on dialects: ق is “q” in the standard, but often a throat catch in Cairo and Beirut, and a g in parts of the Gulf. Learn the standard first.' },
      {
        check: {
          ask: 'Which pair is the difference between “dog” and “heart” in Arabic?',
          replies: ['كَلْب vs قَلْب: a front k, a back q', 'كَلْب vs كَلْم: two different vowels', 'قَلْب vs قَلْب: the same word', 'صَبْر vs سَبْر: a heavy letter'],
          right: 0,
          why: 'Kalb (dog) and qalb (heart) differ only by k and q. Learners who say both as k will say “dog” when they mean “heart.”',
        },
      },
      {
        say: 'Now words you can read, letter by letter, right to left, and some you already use in English.',
        board: {
          title: 'Words with the new letters',
          lines: [
            'ق + م + ر   قَمَر   qamar — moon',
            'ع + ي + ن   عَيْن   ʿayn — eye, spring',
            'ن + ه + ر   نَهْر   nahr — river',
            'ل + ي + م + و + ن   لَيْمُون   laymūn — lemon',
            'خ + ب + ز   خُبْز   khubz — bread',
          ],
        },
      },
      { phrase: { text: 'قَمَر', say: 'qamar · QA-mar', means: 'moon' } },
      { phrase: { text: 'لَيْمُون', say: 'laymūn · lay-MOON', means: 'lemon' } },
      { speak: { text: 'خُبْز', say: 'khubz · KHOOBZ', means: 'bread' } },
      { speak: { text: 'نَهْر', say: 'nahr · NAHR', means: 'river' } },
      { say: 'English “lemon” came from Arabic, by way of Italian and French. The room’s borrowed-words display has many more: sugar, coffee, cotton, algebra.' },
      { translate: { ask: 'Write in Arabic or romanization: “bread.”', accept: ['خبز', 'خُبْز', 'khubz', 'khobz', 'khoubz', 'khubs'], hint: 'kh — u — b — z' } },
      { translate: { ask: 'Write in Arabic or romanization: “river.”', accept: ['نهر', 'نَهْر', 'nahr', 'nahar'], hint: 'it starts with the bowl-shaped n' } },
      {
        listen: {
          text: 'قَلْب',
          ask: 'You hear a word. Which one is it?',
          replies: ['kalb (dog)', 'qalb (heart)', 'khalb'],
          right: 1,
          why: 'The k comes from the back of the throat: qāf. That is قَلْب, “heart.” A front k would make “dog.”',
        },
      },
      {
        check: {
          ask: 'Which letter is the squeezed-throat sound, a voiced cousin of ح?',
          replies: ['غ', 'ع', 'ق', 'ه'],
          right: 1,
          why: 'ع (ʿayn) is the voiced squeeze. غ is the gargled ghayn, ق is the back-of-the-throat q, and ه is a light h.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five throat sounds ه ح خ ع غ in the order they are made, front to back, with one note on each.',
          example: 'ه light puff; ح tight breath; خ scratchy “loch”; ع voiced squeeze; غ gargle',
        },
      },
      { say: 'You have met all 28. They will keep coming back in every lesson. Next: the three long vowels and the first sentence about you.' },
    ],
    recap: [
      'Seven letters are like English (س ش ف ك ل م ن), plus ه, و and ي.',
      'ص ض ط ظ are the heavy versions of س د ت ذ: the tongue is pulled back.',
      'ع is a squeezed voiced throat sound, غ a gargle, خ the “loch,” ح a breathy h, ق a back-of-the-throat k.',
      'ك and ق make different words: كلب is “dog,” قلب is “heart.”',
    ],
    words: [
      { term: 'س ش (sīn, shīn)', means: 'the letters s and sh (three dots)', say: 'seen, sheen' },
      { term: 'ص (ṣād)', means: 'the heavy s', say: 'saad (deep)' },
      { term: 'ع (ʿayn)', means: 'the squeezed throat letter', say: 'ayn (squeezed)' },
      { term: 'غ (ghayn)', means: 'the gargled letter', say: 'ghayn' },
      { term: 'ق (qāf)', means: 'the back-of-the-throat k', say: 'qaaf' },
      { term: 'قَمَر (qamar)', means: 'moon', say: 'QA-mar' },
      { term: 'نَهْر (nahr)', means: 'river', say: 'NAHR' },
      { term: 'خُبْز (khubz)', means: 'bread', say: 'KHOOBZ' },
      { term: 'لَيْمُون (laymūn)', means: 'lemon', say: 'lay-MOON' },
      { term: 'كَلْب (kalb)', means: 'dog', say: 'KALB' },
      { term: 'قَلْب (qalb)', means: 'heart', say: 'QALB (back k)' },
    ],
    homework: {
      deed: 'Practice the throat sounds ح خ ع غ ق for ten minutes',
      how: 'Say each throat sound ten times with your palm at your throat: ح خ ع غ ق. Then say كلب and قلب five times each and feel the k move back. Record yourself on your phone and compare to the room’s voice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab101-4',
    title: 'Long vowels ا و ي, and “اسمي …‏” (My name is …)',
    minutes: 13,
    goals: [
      'Read ā, ū and ī from the letters ا و ي',
      'Say “My name is …” and ask “What is your name?”',
      'Spell a short name in Arabic letters',
    ],
    steps: [
      {
        say: 'Arabic has three long vowels, and they are letters: ا for ā, و for ū, ي for ī. They give a word its length, and you can see them.',
        board: {
          title: 'ARAB 101 · The long vowels',
          lines: [
            'ا   ā   “ah” held long     كِتَاب   kitāb',
            'و   ū   “oo” held long     نُور   nūr',
            'ي   ī   “ee” held long     فِيل   fīl',
            'Long means about twice as long as short',
          ],
        },
      },
      { say: 'Hold a long vowel for two beats and a short one for one. The length matters: it can change a word’s meaning.' },
      { say: 'Say the three out loud: ā, ū, ī. Hold each for two beats, like a held note in a song. Then a short “a, u, i” for one beat.' },
      { phrase: { text: 'كِتَاب', say: 'kitāb · ki-TAAB', means: 'book' } },
      { phrase: { text: 'نُور', say: 'nūr · NOOR', means: 'light' } },
      { phrase: { text: 'فِيل', say: 'fīl · FEEL', means: 'elephant' } },
      { speak: { text: 'كِتَاب', say: 'kitāb · ki-TAAB', means: 'book' } },
      { speak: { text: 'سُوق', say: 'sūq · SOOQ', means: 'market' } },
      { say: 'Short vowels are small marks, not letters, and ordinary Arabic leaves them out. The next class teaches them. Long vowels are always written.' },
      { say: 'The alif can also carry the hamza, the catch in the throat, as in أَنَا (anā), “I.” That little ء on top is the “uh” at the front of the word.' },
      {
        say: 'Six letters never join the letter after them: ا د ذ ر ز و. You met five in lesson 2, and و is the sixth. That is why a word can break into pieces.',
        board: {
          title: 'Not every letter joins',
          lines: [
            'Six letters never join the letter after them:',
            'ا   د   ذ   ر   ز   و',
            'Write them, then lift the pen and start again',
            'Next class: how every letter joins',
          ],
        },
      },
      {
        check: {
          ask: 'In كِتَاب (kitāb), which letter gives the long ā?',
          replies: ['ك', 'ت', 'ا', 'ب'],
          right: 2,
          why: 'The alif, ا, is the long ā in كِتَاب. ك, ت and ب are consonants: k, t and b.',
        },
      },
      {
        say: 'Now the sentence about you. “My name is …” is اِسْمِي, ismī, followed by your name. اسم is “name,” and the ending -ي means “my.”',
        board: {
          title: 'My name is …',
          lines: [
            'اِسْمِي سَام   ismī Sām — my name is Sam',
            'مَا اسْمُكَ؟   mā ismuka? — your name? (to a man)',
            'مَا اسْمُكِ؟   mā ismuki? — your name? (to a woman)',
            'أَنَا مِنْ أَمْرِيكَا   anā min amrīkā — I am from America',
          ],
        },
      },
      { say: 'The ending -ī means “my.” The same slot also holds “your”: -ka to a man, -ki to a woman. You have already heard it in ḥāluka and ḥāluki.' },
      { phrase: { text: 'اِسْمِي سَام', say: 'ismī Sām · IS-mee SAAM', means: 'My name is Sam' } },
      { phrase: { text: 'مَا اسْمُكَ؟', say: 'mā ismuka? · maa IS-moo-ka', means: 'What is your name? (to a man)' } },
      { speak: { text: 'اِسْمِي سَام', say: 'ismī Sām · IS-mee SAAM', means: 'My name is Sam' } },
      { speak: { text: 'مَا اسْمُكِ؟', say: 'mā ismuki? · maa IS-moo-kee', means: 'What is your name? (to a woman)' } },
      {
        lab: {
          title: 'Introducing yourself to Abu Karim',
          at: 2,
          intro: 'Back to the spice stall. Abu Karim wants to know who you are. Put it all together: greeting, name, a polite close.',
          steps: [
            { do: 'Greet him first', see: 'You say “السَّلَامُ عَلَيْكُمْ.” He beams: “وَعَلَيْكُمُ السَّلَامُ! أَهْلًا وَسَهْلًا!” Then he asks, “مَا اسْمُكَ؟”' },
            {
              do: 'He asks your name. Choose your reply',
              ask: 'Your name is Dina. Which answer is right?',
              replies: ['اِسْمِي دِينَا (ismī Dīnā)', 'مَا اسْمُكَ دِينَا (mā ismuka Dīnā)', 'كَيْفَ حَالُكِ دِينَا'],
              right: 0,
              why: 'Ismī is “my name.” Mā ismuka is the question you were just asked, and kayfa ḥāluki asks about health.',
            },
            { do: 'Add something polite', see: 'You say “فُرْصَة سَعِيدَة” — a happy opportunity: pleased to meet you. Abu Karim answers: “أَهْلًا وَسَهْلًا!” — welcome, again.' },
            {
              do: 'He asks where you are from',
              ask: 'He says: “مِنْ أَيْنَ أَنْتَ؟” You answer, “أَنَا مِنْ أَمْرِيكَا.” What did you tell him?',
              replies: ['Where you are going', 'How old you are', 'That you are from America'],
              right: 2,
              why: 'Anā is “I,” min is “from,” and amrīkā is America: “I am from America.”',
            },
            { do: 'Say goodbye', see: 'You say “مَعَ السَّلَامَة.” He tucks a handful of cinnamon into your hand, “هَدِيَّة” — a gift — and laughs at your accent. Kindly.' },
          ],
          record: 'Write your own name in Arabic letters, long vowels and all, and then say the sentence: ismī …',
          after: 'An introduction is the most useful thing in any language. You can now do one in Arabic.',
        },
      },
      { say: 'In the Arab world a guest is welcomed warmly and often offered tea or coffee. Accept it, or decline warmly with thanks. Both are part of the greeting.' },
      {
        say: 'Spell a name. “Sam” has a long a, so it is س + ا + م: سَام. “Tom” is تُوم, with و for the oo. “Dina” is دِينَا.',
        board: {
          title: 'Writing names',
          lines: [
            'سام   Sām — س + ا + م',
            'دينا   Dīnā — د + ي + ن + ا',
            'توم   Tūm — ت + و + م',
            'Use ا و ي for long vowels; listen for length',
          ],
        },
      },
      { say: 'English names are spelled by ear. Write the sounds you hear, with ا و ي where a vowel is long. Two people may spell one name differently.' },
      { translate: { ask: 'Write in Arabic or romanization: “My name is Sam.”', accept: ['اسمي سام', 'اِسْمِي سَام', 'ismi sam', 'ismee sam', 'ismi saam', 'ismee saam', 'ismi sām'], hint: 'ismī … then the name Sam' } },
      { translate: { ask: 'Write in Arabic or romanization: “What is your name?” (to a man)', accept: ['ما اسمك', 'مَا اسْمُكَ', 'ma ismuka', 'maa ismuka', 'ma ismak', 'maa ismak', 'ma esmak'], hint: 'mā ism…' } },
      {
        listen: {
          text: 'اِسْمِي كَرِيم',
          ask: 'What did he say?',
          replies: ['What is your name?', 'My name is Karim', 'I am from Karim'],
          right: 1,
          why: 'Ismī is “my name,” and Karim is the name. A question would begin with mā: “mā ismuka?”',
        },
      },
      {
        check: {
          ask: 'Dina is introducing herself and asking Sam. What does she say?',
          replies: ['اِسْمِي دِينَا، مَا اسْمُكَ؟', 'مَا اسْمُكِ دِينَا، اِسْمِي؟', 'اِسْمُكَ دِينَا، مَا اسْمِي؟', 'مَا اسْمُكَ، اِسْمِي سَام'],
          right: 0,
          why: 'She says her own name with ismī, then asks him with mā ismuka. The others put the question and the answer in the wrong place.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you write a long vowel, and what is different about the six letters that never join?',
          look: ['ا', 'و', 'ي', 'join', 'after'],
          model: 'The long vowels are the letters ا ā, و ū and ي ī, always written. Six letters, ا د ذ ر ز و, never join the letter after them.',
        },
      },
      { say: 'That is the alphabet, the sounds, and your first sentence. In ARAB 102, the letters start to join and the words come alive. Wonderful work.' },
    ],
    recap: [
      'ا و ي are the long vowels ā ū ī; short vowels are small marks that ordinary text leaves out.',
      'Six letters never join the one after them: ا د ذ ر ز و.',
      'اسمي … means “my name is …”; ما اسمك؟ asks the name: -ka for a man, -ki for a woman.',
      'Say أنا من … for where you are from, and فرصة سعيدة when you meet someone.',
    ],
    words: [
      { term: 'كِتَاب (kitāb)', means: 'book', say: 'ki-TAAB' },
      { term: 'نُور (nūr)', means: 'light', say: 'NOOR' },
      { term: 'فِيل (fīl)', means: 'elephant', say: 'FEEL' },
      { term: 'سُوق (sūq)', means: 'market', say: 'SOOQ' },
      { term: 'اِسْم (ism)', means: 'name', say: 'ISM' },
      { term: 'اِسْمِي (ismī)', means: 'my name', say: 'IS-mee' },
      { term: 'مَا اسْمُكَ؟ (mā ismuka?)', means: 'what is your name? (to a man)', say: 'maa IS-moo-ka' },
      { term: 'أَنَا (anā)', means: 'I', say: 'a-NAA' },
      { term: 'مِنْ (min)', means: 'from', say: 'MIN' },
      { term: 'فُرْصَة سَعِيدَة (furṣa saʿīda)', means: 'pleased to meet you', say: 'FOOR-sa sa-EE-da' },
    ],
    homework: {
      deed: 'Introduce yourself in Arabic to a person, and write your name',
      how: 'Say اسمي … and ما اسمك؟ aloud to someone, or to a recording of yourself. Then write your name in Arabic letters, with long vowels where you hear them, and read it back right to left.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A shopkeeper says to you: السَّلَامُ عَلَيْكُمْ. What is the natural reply?',
    replies: ['مَعَ السَّلَامَة', 'شُكْرًا', 'عَفْوًا', 'وَعَلَيْكُمُ السَّلَامُ'],
    right: 3,
    why: 'The greeting of peace is answered by turning it around: wa ʿalaykumu s-salām, “and upon you, peace.”',
  },
  {
    ask: 'Which side of the page does a line of Arabic start from?',
    replies: ['The left, like English', 'The right, and runs left', 'The top, running down', 'Either, it does not matter'],
    right: 1,
    why: 'Arabic is written and read right to left. Letters, words and lines all start at the right edge.',
  },
  {
    ask: 'Two letters share one shallow “boat” shape. One has a single dot below, the other two dots above. Which pair is that?',
    replies: ['ب and ت', 'ت and ث', 'ج and ح', 'ر and ز'],
    right: 0,
    why: 'ب has one dot below and ت has two above. ت and ث both have dots above; ج ح and ر ز are other families.',
  },
  {
    ask: 'Someone greets you with صَبَاحُ الخَيْر in the morning. Which is the traditional reply?',
    replies: ['صَبَاحُ النُّور', 'مَسَاءُ النُّور', 'مَسَاءُ الخَيْر', 'شُكْرًا جَزِيلًا'],
    right: 0,
    why: 'Morning of goodness is answered with morning of light, ṣabāḥ an-nūr. The evening pair belongs to the evening.',
  },
  {
    ask: 'Which letter makes the scratchy sound of Scottish “loch”?',
    replies: ['ج', 'ح', 'ع', 'خ'],
    right: 3,
    why: 'خ (khā’) has a dot above and sounds like “loch.” ح is a breathy h, and ع is a squeezed voiced sound.',
  },
  {
    ask: 'Why does it matter whether you say كَلْب with a k or قَلْب with a q?',
    replies: ['It is only a matter of accent', 'They are two different words: dog and heart', 'Only ك is correct in standard Arabic', 'Only قلب is used in speech'],
    right: 1,
    why: 'Kalb is “dog” and qalb is “heart.” The back-of-the-throat qāf is a different letter and makes a different word.',
  },
  {
    ask: 'Which letters are the three long vowels of Arabic, ā, ū and ī?',
    replies: ['ا و ي', 'ب ت ث', 'ك ل م', 'س ش ص'],
    right: 0,
    why: 'ا is ā, و is ū and ي is ī. They are letters, so the length of a vowel is always written down.',
  },
  {
    ask: 'Your name is Sam and a man asks you مَا اسْمُكَ؟ What do you answer?',
    replies: ['مَا اسْمُكَ سَام', 'أَنَا مِنْ سَام', 'اِسْمِي سَام', 'مَعَ السَّلَامَة'],
    right: 2,
    why: 'Ismī is “my name,” so ismī Sām: “my name is Sam.” The first repeats his question, and min means “from.”',
  },
  {
    ask: 'How many letters are in the Arabic alphabet, and do they have capitals?',
    replies: ['26, with capitals', '32, with capitals', '28, with no capitals', '28, with capitals at the right'],
    right: 2,
    why: 'Arabic has 28 letters and no capitals. The hamza ء is a 29th sign that goes with them.',
  },
  {
    ask: 'Which set lists the six letters that never join the letter after them?',
    replies: ['ب ت ث ن ي ف', 'ا د ذ ر ز و', 'س ش ص ض ط ظ', 'ج ح خ ع غ ق'],
    right: 1,
    why: 'ا د ذ ر ز و stop the join: after them you lift the pen. All the others reach forward to the next letter.',
  },
];
