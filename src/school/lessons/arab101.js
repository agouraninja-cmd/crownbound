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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab101-5',
    title: 'Dot detectives: letters that differ only by dots',
    minutes: 12,
    goals: [
      'Name a letter from its body and its dots, every time',
      'Catch the dot slips that turn one word into another',
      'Read and say pairs such as جبل / حبل and عرب / غرب',
    ],
    steps: [
      {
        say: 'مرحبًا again. Unit 1 gave you all 28 letters. Unit 2 makes you quick and sure with them, and we start with what trips every beginner: dots.',
        board: {
          title: 'ARAB 101 · Practice',
          lines: [
            'Unit 1: the letters. Unit 2: using them until they stick',
            'Today: dots, the whole difference between many letters',
            'Rule: read the body first, then count the dots',
            'Then say where they sit: above, below or inside',
          ],
        },
      },
      { say: 'A dot is not decoration. Take one away and a letter becomes another letter. A reader checks dots the way a cashier checks zeros.' },
      {
        say: 'Here is the checklist I use myself. Body first, then the dots, then where they sit. It takes one second and removes most mistakes.',
        board: {
          title: 'The dot checklist',
          lines: [
            '1  Look at the body: boat, hook, corner, tail…',
            '2  Count the dots: none, one, two or three',
            '3  Place them: above, below or inside',
            '4  Say the sound, then the letter’s name',
            '5  Unsure? Cover it, write it again, compare',
          ],
        },
      },
      {
        say: 'One worked case. جَبَل, jabal, means “mountain.” It starts with a hook with a dot inside: jīm. Take the dot out and you have ḥā’, a different word.',
        board: {
          title: 'Worked case: one dot',
          lines: [
            'جَبَل   jabal — mountain   (dot inside the hook)',
            'حَبْل   ḥabl — rope   (no dot)',
            'ج = j        ح = ḥ',
            'Same body, one dot, two different words',
          ],
        },
      },
      { phrase: { text: 'جَبَل', say: 'jabal · JA-bal', means: 'mountain' } },
      { phrase: { text: 'حَبْل', say: 'ḥabl · HABL (breathy h)', means: 'rope' } },
      { say: 'Say them aloud: jabal, ḥabl. Your ears check the sound while your eyes check the dot. Two checks are better than one.' },
      {
        say: 'A second pair, and a useful one: عَرَب, ʿarab, “Arabs,” and غَرْب, gharb, “west.” The ʿayn has no dot. The ghayn has a dot above.',
        board: {
          title: 'Another pair',
          lines: [
            'عَرَب   ʿarab — Arabs',
            'غَرْب   gharb — west',
            'ع no dot        غ dot above',
            'ʿayn squeezes the throat; ghayn gargles and hums',
          ],
        },
      },
      { phrase: { text: 'عَرَب', say: 'ʿarab · A-rab (squeeze the throat on the A)', means: 'Arabs' } },
      { phrase: { text: 'غَرْب', say: 'gharb · GHARB (a gargle, like a French r)', means: 'west' } },
      { speak: { text: 'جَبَل', say: 'jabal · JA-bal', means: 'mountain' } },
      { speak: { text: 'عَرَب', say: 'ʿarab · A-rab', means: 'Arabs' } },
      { speak: { text: 'غَرْب', say: 'gharb · GHARB', means: 'west' } },
      {
        check: {
          ask: 'On a map you read the word غرب. Which direction is it?',
          replies: ['East', 'North', 'West', 'South'],
          right: 2,
          why: 'Gharb is “west.” With no dot on the first letter it would be ʿarab, “Arabs.” One dot above the ʿayn makes the ghayn.',
        },
      },
      { say: 'Dots come in families. ب ت ث share one body and ج ح خ share another. Before you move on, name all the members of a family without looking.' },
      { say: 'A tip from my father the sign painter: he painted the dots last, with a smaller brush. A sign with a missing dot makes the whole shop look careless.' },
      { say: 'When you are unsure, ask what the dot would change. If two words could fit the place, slow down and check the dot, because meaning hides there.' },
      { say: 'In fast handwriting two dots often become a short dash, and three become a little hat. Do not let that fool you. Count them as dots.' },
      {
        lab: {
          title: 'Dots at the reed pen desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has pages of pairs that differ by a dot. Write them and find the slips.',
          steps: [
            { do: 'Write ج, body first, dot last', see: 'Yasmin watches your hand: the hook from right to left, then the dot inside it, last. “جَيِّد!” she says. Good.' },
            {
              do: 'Change عَرَب into the word for west',
              ask: 'What do you add to the first letter?',
              replies: ['A dot above it', 'A dot below it', 'Two dots above it'],
              right: 0,
              why: 'One dot above turns ʿayn into ghayn, so عرب becomes غرب. Two dots would make a different letter, and none of it would be a word.',
            },
            {
              do: 'Read Yasmin’s wobbly page',
              ask: 'A hook has no dot at all. Which letter is it?',
              replies: ['ج', 'ح', 'خ'],
              right: 1,
              why: 'A hook with no dot is ح (ḥā’). Inside is ج, above is خ.',
            },
            { do: 'Read your page back, right to left', see: 'Count every dot out loud, letter by letter. Yasmin finds one missing dot in a word: you saw it before she did.' },
          ],
          record: 'Write one dot pair from today and say what a missing dot would change.',
          after: 'That is how you check your own work: slowly, letter by letter, counting dots. Fast reading comes later.',
        },
      },
      {
        say: 'Self-checking is a skill. After you write a word, cover it, write it again from memory, and compare. Any difference is a dot or a letter to learn.',
        board: {
          title: 'Check your own work',
          lines: [
            'Write the word. Cover it. Write it again.',
            'Compare: a difference is a dot or a letter slip',
            'Say it aloud; sound and sight must agree',
            'Fix only the slip, then do the next one',
          ],
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “mountain.”', accept: ['جبل', 'جَبَل', 'jabal', 'jebel', 'gabal'], hint: 'it starts with j…' } },
      { translate: { ask: 'Write in Arabic or romanization: “west.”', accept: ['غرب', 'غَرْب', 'gharb', 'gharab', 'gherb', 'garb'], hint: 'a gargled gh at the start' } },
      {
        listen: {
          text: 'حَبْل',
          ask: 'Which word did you hear?',
          replies: ['Mountain (jabal)', 'Rope (ḥabl)', 'West (gharb)'],
          right: 1,
          why: 'It started with the tight, breathy ḥ and ended with “bl.” Jabal starts with j, and gharb starts with a gargle.',
        },
      },
      {
        check: {
          ask: 'You wrote حبل for “mountain.” What went wrong?',
          replies: ['You left out the dot inside the first letter', 'You wrote it from left to right', 'You used the wrong long vowel', 'You wrote the letters too large'],
          right: 0,
          why: 'Mountain is جبل, with a dot inside the hook. Without it you have written ḥabl, “rope.” The word, not the letter, is what goes wrong.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own three-line dot checklist in your own words, plus the dot pair you are most likely to mix up.',
          example: 'Body first. Count dots. Say where. My risk: ج ح خ, three hooks, one dot apart.',
        },
      },
      { say: 'Good detective work. Mistakes are the point of this unit: every dot you get wrong today is a dot you will not forget. Next, the same for sounds.' },
    ],
    recap: [
      'Read a letter in three moves: its body, its dots, where the dots sit.',
      'One dot changes the word: جبل (mountain) and حبل (rope), عرب (Arabs) and غرب (west).',
      'In fast handwriting two dots can be a dash and three a hat; count them anyway.',
      'Check your own work by covering the word, writing it again from memory and comparing.',
    ],
    words: [
      { term: 'جَبَل (jabal)', means: 'mountain', say: 'JA-bal' },
      { term: 'حَبْل (ḥabl)', means: 'rope', say: 'HABL' },
      { term: 'عَرَب (ʿarab)', means: 'Arabs', say: 'A-rab' },
      { term: 'غَرْب (gharb)', means: 'west', say: 'GHARB' },
      { term: 'نُقْطَة (nuqṭa)', means: 'dot, point', say: 'NOOK-ta' },
      { term: 'حَرْف (ḥarf)', means: 'letter (of the alphabet)', say: 'HARF' },
      { term: 'كَلِمَة (kalima)', means: 'word', say: 'KA-li-ma' },
      { term: 'جَيِّد (jayyid)', means: 'good', say: 'JAY-yid' },
    ],
    homework: {
      deed: 'Make 14 dot cards and test yourself on them',
      how: '1. Cut 14 small cards from paper.\n2. On one side of each, write a letter with its dots: ب ت ث ج ح خ د ذ ر ز س ش ع غ, body first, dots last.\n3. On the back, write its name and sound.\n4. Shuffle them, look at the front, say the name, and flip to check.\n5. Put wrong ones in a second pile and go through that pile twice. Keep the cards: they are for lesson 6 and 7 too.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab101-6',
    title: 'Sounds under pressure: heavy, light and throat pairs',
    minutes: 13,
    goals: [
      'Hear and say light and heavy pairs: س / ص and ت / ط',
      'Keep ك and ق, and ع and the hamza, apart',
      'Record yourself and check your sounds without a teacher',
    ],
    steps: [
      {
        say: 'Last time: dots on the page. Today: the sounds that English hides from you. Four pairs, and each pair is really two different words.',
        board: {
          title: 'ARAB 101 · Sounds in pairs',
          lines: [
            'س light  /  ص heavy   (sayf, ṣayf)',
            'ت light  /  ط heavy   (tīn, ṭīn)',
            'ك front  /  ق back    (kalb, qalb)',
            'ع squeeze  /  ء catch (ʿalam, alam)',
          ],
        },
      },
      { say: 'English speakers treat each pair as one sound. Arabic speakers hear two, and a mix-up gives a different word. That is why we drill them.' },
      { say: 'Heavy letters also darken the vowels near them. Listen to the vowel, and you can often hear a heavy letter before you see it.' },
      {
        say: 'First pair. سَيْف, sayf, is a sword, with a plain s. صَيْف, ṣayf, is summer, with a heavy s: the tongue pulled back and the “ay” gone dark.',
        board: {
          title: 'Sword and summer',
          lines: [
            'سَيْف   sayf — sword   (light s, bright vowel)',
            'صَيْف   ṣayf — summer   (heavy s, dark vowel)',
            'Pull the tongue back for ص',
            'The vowel next to it goes dark too',
          ],
        },
      },
      { phrase: { text: 'سَيْف', say: 'sayf · SAYF (light s)', means: 'sword' } },
      { phrase: { text: 'صَيْف', say: 'ṣayf · SAYF (heavy s, tongue back, dark a)', means: 'summer' } },
      { speak: { text: 'سَيْف', say: 'sayf · SAYF', means: 'sword' } },
      { speak: { text: 'صَيْف', say: 'ṣayf · SAYF (dark a)', means: 'summer' } },
      {
        say: 'Second pair. تِين, tīn, is a fig. طِين, ṭīn, is mud. The heavy ṭ is a t with the tongue pulled back and a full mouth.',
        board: {
          title: 'Fig and mud',
          lines: [
            'تِين   tīn — fig   (light t)',
            'طِين   ṭīn — mud   (heavy ṭ)',
            'Heavy letters: ص ض ط ظ',
            'Dots do not separate them; the body does',
          ],
        },
      },
      { phrase: { text: 'تِين', say: 'tīn · TEEN', means: 'fig' } },
      { phrase: { text: 'طِين', say: 'ṭīn · TEEN (heavy t, tongue back)', means: 'mud' } },
      {
        lab: {
          title: 'Light and heavy at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. We will say each pair, feel the tongue move, and hear what a mix-up costs.',
          steps: [
            { do: 'Say س, then ص, with a finger under your chin', see: 'In ص your tongue pulls back and your jaw drops a little, the mouth rounds, and the “a” after it sounds darker, as in a deep “sahd.”' },
            {
              do: 'Abu Karim says a word for the hot season',
              ask: 'He starts the word with a deep, dark s. Which word is it?',
              replies: ['سَيْف (sayf), sword', 'صَيْف (ṣayf), summer', 'سَيْر (sayr), a walk'],
              right: 1,
              why: 'The deep s is ص, so the word is ṣayf, summer. Say it light and you are talking about a sword in July.',
            },
            { do: 'Say تِين, then طِين', see: 'The first is bright and quick: a fig. The second is deeper and fuller, with your tongue back: mud. Say each three times.' },
            {
              do: 'A shopper asks for “mud” by mistake',
              ask: 'She says tīn with a light t. What did she ask for?',
              replies: ['Mud', 'A fig', 'A sword'],
              right: 1,
              why: 'A light t gives tīn, a fig. Mud needs the heavy ṭ. Context usually saves you, but not always.',
            },
            {
              do: 'Say كَلْب, then قَلْب',
              ask: 'You say kalb with a plain k. What did you say?',
              replies: ['Dog', 'Heart', 'Nothing, it is not a word'],
              right: 0,
              why: 'Kalb is “dog.” For “heart,” the k moves back into the throat: qalb. A tiny change, a different word.',
            },
          ],
          record: 'Write each pair with its meanings, and mark which letter in each is the heavy or back one.',
          after: 'You do not need perfect sounds, only sounds your listener can tell apart. That is what we are training.',
        },
      },
      { say: 'Be kind to your throat. If ع hurts, you are pressing too hard. Squeeze gently, as if lifting a light bag, and let the voice come through.' },
      {
        say: 'Last pair. عَلَم, ʿalam, is a flag, and أَلَم, alam, is pain. The ʿayn squeezes the throat. The hamza is only a small stop, like the break in “uh-oh.”',
        board: {
          title: 'Flag and pain',
          lines: [
            'عَلَم   ʿalam — flag   (squeezed throat)',
            'أَلَم   alam — pain   (a small catch, then a)',
            'ع is the one that tires the throat',
            'ء is only a stop',
          ],
        },
      },
      { phrase: { text: 'عَلَم', say: 'ʿalam · A-lam (squeeze the throat)', means: 'flag' } },
      { speak: { text: 'عَلَم', say: 'ʿalam · A-lam', means: 'flag' } },
      { say: 'These are everyday words: a weather report says ṣayf, a museum label says sayf. A listener must pick the right one from the sound alone.' },
      { say: 'Dialects change some of these sounds, but a clear ṣ, a clear q and a clear ʿ are understood from Morocco to Iraq. Clear is better than fast.' },
      { say: 'Now check your sounds without me. Record yourself on a phone, play it tomorrow, and listen as a stranger would. Do the pairs sound different?' },
      {
        say: 'A native recording is the other half. Many online dictionaries and sites like Forvo play a word spoken by a native speaker. Say it, play it, compare.',
        board: {
          title: 'Check your sounds alone',
          lines: [
            'Record the pair on your phone, one after the other',
            'Wait a day. Listen as if it were someone else',
            'Play a native recording of the same two words',
            'Mark the pair you could not tell apart; drill it',
          ],
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “summer.”', accept: ['صيف', 'صَيْف', 'ṣayf', 'sayf', 'seif', 'saif', 'sayf'], hint: 'a heavy s, then ayf' } },
      { translate: { ask: 'Write in Arabic or romanization: “mud.”', accept: ['طين', 'طِين', 'ṭīn', 'tin', 'teen', 'tiin'], hint: 'a heavy t and a long ī' } },
      {
        listen: {
          text: 'قَلْب',
          ask: 'You heard a k that came from far back in the throat. Which word is it?',
          replies: ['Dog', 'Heart', 'Flag'],
          right: 1,
          why: 'Qāf, the back k, makes qalb: heart. A front k would make kalb: dog.',
        },
      },
      {
        check: {
          ask: 'Which pair of words differs only in a heavy versus a light letter?',
          replies: ['جبل and حبل', 'عرب and غرب', 'سيف and صيف', 'كلب and قلب'],
          right: 2,
          why: 'Sayf (sword) has a light س and ṣayf (summer) has a heavy ص. جبل/حبل and عرب/غرب differ by a dot; كلب/قلب is a front k against a back q.',
        },
      },
      {
        check: {
          ask: 'A friend says her sound for “flag” is just “alam.” What is the likely problem?',
          replies: ['She is saying it too fast', 'She dropped the squeezed ʿayn', 'She used the wrong long vowel', 'She used a heavy letter'],
          right: 1,
          why: 'ʿAlam begins with the squeezed throat sound. A plain stop and a gives alam, which means “pain.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you tell a heavy letter from a light one, and how would you check your own sounds this week?',
          look: ['tongue', 'back', 'dark', 'record', 'native'],
          model: 'Heavy letters pull the tongue back, round the mouth and darken the vowel. I record myself, wait, and compare with a native recording.',
        },
      },
      { say: 'You hear differences now that you could not a week ago. Next, we put letters together and read words with no help.' },
    ],
    recap: [
      'Light and heavy pairs are different words: سيف (sword) and صيف (summer), تين (fig) and طين (mud).',
      'ك is a front k and ق a back one: كلب is “dog,” قلب is “heart.”',
      'ع squeezes the throat and ء is only a stop: علم is “flag,” ألم is “pain.”',
      'Check yourself by recording, waiting a day and comparing with a native recording.',
    ],
    words: [
      { term: 'سَيْف (sayf)', means: 'sword', say: 'SAYF' },
      { term: 'صَيْف (ṣayf)', means: 'summer', say: 'SAYF (dark a)' },
      { term: 'تِين (tīn)', means: 'fig', say: 'TEEN' },
      { term: 'طِين (ṭīn)', means: 'mud', say: 'TEEN (heavy t)' },
      { term: 'كَلْب (kalb)', means: 'dog', say: 'KALB' },
      { term: 'قَلْب (qalb)', means: 'heart', say: 'QALB' },
      { term: 'عَلَم (ʿalam)', means: 'flag', say: 'A-lam' },
      { term: 'أَلَم (alam)', means: 'pain', say: 'A-lam (a small catch first)' },
    ],
    homework: {
      deed: 'Record the four sound pairs and compare them to a native voice',
      how: '1. On your phone, record yourself saying: sayf, ṣayf; tīn, ṭīn; kalb, qalb; ʿalam, alam.\n2. Wait at least an hour, then play it back.\n3. Look up each word in an online dictionary or Forvo and listen to a native speaker.\n4. Play yours and theirs one after the other for each pair.\n5. Write down the pair you could not tell apart. Record that pair again five times.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab101-7',
    title: 'Reading words with no help: sound them out and guess',
    minutes: 13,
    goals: [
      'Read a short Arabic word letter by letter, right to left',
      'Use the long vowels and context to fill in what is not written',
      'Recognize ة at the end of a word and say it as “-a”',
    ],
    steps: [
      {
        say: 'So far I wrote tiny vowel marks over the words to help. Real Arabic usually has none. Today you read like a real reader: only the letters.',
        board: {
          title: 'ARAB 101 · Reading with no help',
          lines: [
            'Real texts leave out the short vowel marks',
            'Long vowels ا و ي are always there',
            'Read the consonants, then fit a word you know',
            'Context does the rest: a sign, a shelf, a sentence',
          ],
        },
      },
      { say: 'It sounds hard, and it is hard at first. A word on a sign is nearly always one you already know, so you are matching, not decoding from nothing.' },
      { say: 'This is how children learn, too. Early books have the vowel marks, and later ones take them away as the reader grows surer.' },
      {
        say: 'Worked case: كتاب. Right to left that is k, t, ā, b. The alif is long, so the middle is ā. You know that word. It is “book,” kitāb.',
        board: {
          title: 'Worked case: كتاب',
          lines: [
            'كتاب  =  ك + ت + ا + ب',
            'k · t · ā · b   (start at the right edge)',
            'The long vowel ا is written; the short ones are not',
            'Fit a known word: kitāb, a book',
          ],
        },
      },
      { phrase: { text: 'كِتَاب', say: 'kitāb · ki-TAAB', means: 'book' } },
      { say: 'The three steps: say the letters in order, mark the long vowels, then try a short vowel in each gap until a word you know comes out.' },
      {
        say: 'One new sign you need: ة, ta marbūṭa. It ends many words, and it sounds like “-a.” It looks like a ه with two dots, and you have seen it in السلامة.',
        board: {
          title: 'The ending ة',
          lines: [
            'ة   said “-a”   mostly at the END of a word',
            'مكتبة   maktaba — library',
            'قهوة   qahwa — coffee',
            'Two dots on a ه shape: that is not a plain ه',
            'It never starts a word, and nothing joins after it',
          ],
        },
      },
      { phrase: { text: 'مَكْتَبَة', say: 'maktaba · MAK-ta-ba', means: 'library' } },
      { phrase: { text: 'قَهْوَة', say: 'qahwa · QAH-wa', means: 'coffee' } },
      { speak: { text: 'مَكْتَبَة', say: 'maktaba · MAK-ta-ba', means: 'library' } },
      { speak: { text: 'قَهْوَة', say: 'qahwa · QAH-wa', means: 'coffee' } },
      {
        say: 'Your turn, with no vowels at all. Read these cards from the right: سوق, مطعم, بنك. One has a heavy letter and a throat letter.',
        board: {
          title: 'Cards with no help',
          lines: [
            'سوق   sūq — market   (و is a long ū)',
            'مطعم   maṭʿam — restaurant   (ṭ and ʿ)',
            'بنك   bank — bank   (a loanword)',
            'نهر   nahr — river',
          ],
        },
      },
      { phrase: { text: 'مَطْعَم', say: 'maṭʿam · MAT-am (heavy ṭ, then squeezed throat)', means: 'restaurant' } },
      { speak: { text: 'سُوق', say: 'sūq · SOOQ', means: 'market' } },
      { say: 'Do not read left to right out of habit. If a word comes out backward, like “bat-ak,” start again from the right edge.' },
      { say: 'Loanwords are the easy ones. You already know the word, so بنك reads itself from three letters, and تلفزيون, television, almost does too.' },
      {
        lab: {
          title: 'Reading the cards at the reed pen desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has laid out cards with no vowel marks. Read each one the way a real reader does.',
          steps: [
            { do: 'Pick up the first card: سوق', see: 'Yasmin points: the و is long, so the vowel in the middle is ū. “Which word do you know that is s, ū, q?” You say it. She nods.' },
            {
              do: 'Read the next card: مكتبة',
              ask: 'It ends in ة. What is the card?',
              replies: ['A library (maktaba)', 'A market (sūq)', 'A restaurant (maṭʿam)'],
              right: 0,
              why: 'M-k-t-b and the ending -a: maktaba, a library. You can read it from the consonants, because the word is one you know.',
            },
            { do: 'Read the third card: بنك', see: 'No long vowel, no throat letter. B-n-k. Yasmin grins: it is a word you already use. “Bank.” Arabic borrowed it, too.' },
            {
              do: 'Read the last card: مطعم',
              ask: 'It starts with م and has a heavy letter in it. Which place is it?',
              replies: ['A bank', 'A restaurant', 'A river'],
              right: 1,
              why: 'M, heavy ṭ, throat ʿ, m: maṭʿam, a restaurant. A heavy ط is the clue that separates it from the others.',
            },
            { do: 'Check your own work', see: 'Yasmin turns the cards over: each has the word with its vowel marks. Anything you got wrong, you turn into a card of your own to read again tomorrow.' },
          ],
          record: 'Write the four words with no vowel marks, then say what each one is.',
          after: 'That is reading. You will meet more of these in the market and in the next class, where letters start to join.',
        },
      },
      { say: 'Many words come in families that share the same three consonants. You will meet that in ARAB 201. For now, notice repeated letters.' },
      { say: 'When a word is new, do not panic. Read what you can, find the long vowels, and ask: where am I? A bank sign is not going to say “mud.”' },
      { translate: { ask: 'Write in Arabic or romanization: “library.”', accept: ['مكتبة', 'مَكْتَبَة', 'maktaba', 'maktabah', 'maktabe'], hint: 'it starts with mak… and ends in -a' } },
      { translate: { ask: 'Write in Arabic or romanization: “restaurant.”', accept: ['مطعم', 'مَطْعَم', 'maṭʿam', 'matam', 'mat3am', 'maTam', 'mata3m'], hint: 'ma, then heavy ṭ, then ʿ' } },
      {
        listen: {
          text: 'سُوق',
          ask: 'You heard a word with a long ū. What is it?',
          replies: ['A river', 'A market', 'A book'],
          right: 1,
          why: 'Sūq is “market,” with the long ū from و. A river is nahr, and a book is kitāb.',
        },
      },
      {
        check: {
          ask: 'You see مكتبة on a door. Which clue tells you the last sound is “-a”?',
          replies: ['The long vowel ا at the end', 'The two dots on the ة', 'A heavy letter in the middle', 'The word is read left to right'],
          right: 1,
          why: 'The two dots on a ه shape make ة, said “-a.” It is not a plain ه, which would be a light “h,” as at the end of الله.',
        },
      },
      {
        check: {
          ask: 'You can read the letters of a new word, but not the short vowels. What do you do?',
          replies: ['Skip the word', 'Guess any vowels', 'Fit a word you know to the place and the letters', 'Ask for a translation first'],
          right: 2,
          why: 'Real readers match the consonants and long vowels to words they know, using the place. A guess from nothing is not reading.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three steps you use to read a word with no vowel marks, then one sign or label near you that you could read this way.',
          example: '1 letters in order, 2 long vowels, 3 fit a word I know. The sign: مطعم at the restaurant on my street.',
        },
      },
      { say: 'You can read, in the real world, with no marks. Next time we put it all into a full conversation and check ourselves again.' },
    ],
    recap: [
      'Real Arabic leaves out short vowels, but writes the long ones: ا و ي.',
      'Read the letters in order, mark the long vowels, then fit a word you know in the place.',
      'ة at the end of a word is said “-a”: مكتبة (maktaba), قهوة (qahwa).',
      'A heavy or throat letter is a clue: مطعم has both, and only one word on the cards fits.',
    ],
    words: [
      { term: 'كِتَاب (kitāb)', means: 'book', say: 'ki-TAAB' },
      { term: 'مَكْتَبَة (maktaba)', means: 'library, bookshop', say: 'MAK-ta-ba' },
      { term: 'قَهْوَة (qahwa)', means: 'coffee', say: 'QAH-wa' },
      { term: 'مَطْعَم (maṭʿam)', means: 'restaurant', say: 'MAT-am' },
      { term: 'بَنْك (bank)', means: 'bank', say: 'BANK' },
      { term: 'سُوق (sūq)', means: 'market', say: 'SOOQ' },
      { term: 'نَهْر (nahr)', means: 'river', say: 'NAHR' },
      { term: 'قَمَر (qamar)', means: 'moon', say: 'QA-mar' },
    ],
    homework: {
      deed: 'Find and read five Arabic words with no vowel marks',
      how: '1. Find five short Arabic words with no vowel marks: a news site, an Arabic-language grocery store label, a menu, or a photo of a sign. Take a screenshot or a photo of each.\n2. For each, write the letters in order, mark the long vowels, and say what you think it is.\n3. Then look it up in an online dictionary to check.\n4. Keep a short list of what you got right and what you got wrong, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab101-8',
    title: 'A whole conversation, and how to check yourself',
    minutes: 13,
    goals: [
      'Hold a 30-second conversation with greeting, name, origin, thanks and goodbye',
      'Say yes, no, please and sorry, to a man or a woman',
      'Check a recording of yourself against a simple list',
    ],
    steps: [
      {
        say: 'Today everything comes together: greeting, name, where you are from, and a polite close. A whole conversation, from memory, in about thirty seconds.',
        board: {
          title: 'ARAB 101 · A whole conversation',
          lines: [
            'السَّلَامُ عَلَيْكُمْ  /  وَعَلَيْكُمُ السَّلَامُ',
            'مَا اسْمُكَ؟  /  اِسْمِي سَام، وَأَنْتَ؟',
            'أَنَا مِنْ أَمْرِيكَا  /  أَهْلًا وَسَهْلًا',
            'شُكْرًا  /  عَفْوًا  /  مَعَ السَّلَامَة',
          ],
        },
      },
      { say: 'Four small words make you polite in any shop: yes, no, please and sorry. Please follows the person you speak to; sorry follows the speaker.' },
      {
        say: 'نَعَم is yes, and لَا is no. For please, say مِنْ فَضْلِكَ to a man and مِنْ فَضْلِكِ to a woman. Sorry is آسِف for a man and آسِفَة for a woman.',
        board: {
          title: 'Small polite words',
          lines: [
            'نَعَم   naʿam — yes        لَا   lā — no',
            'مِنْ فَضْلِكَ / فَضْلِكِ   min faḍlika / faḍliki — please',
            'آسِف / آسِفَة   āsif / āsifa — sorry (man / woman)',
            'تَفَضَّلْ   tafaḍḍal — please, here you are (to a man)',
          ],
        },
      },
      { phrase: { text: 'نَعَم', say: 'naʿam · NA-am (squeeze the throat)', means: 'Yes' } },
      { phrase: { text: 'مِنْ فَضْلِكَ', say: 'min faḍlika · min FAD-li-ka (heavy ḍ)', means: 'Please (to a man)' } },
      { phrase: { text: 'آسِف', say: 'āsif · AA-sif', means: 'Sorry (said by a man)' } },
      { phrase: { text: 'آسِفَة', say: 'āsifa · AA-si-fa', means: 'Sorry (said by a woman)' } },
      { speak: { text: 'لَا، شُكْرًا', say: 'lā, shukran · LAA, SHOOK-ran', means: 'No, thank you' } },
      { speak: { text: 'مِنْ فَضْلِكِ', say: 'min faḍliki · min FAD-li-kee', means: 'Please (to a woman)' } },
      {
        say: 'Here is the whole conversation. Listen for the pattern: a greeting returns a greeting, and a question about the name returns the name.',
        board: {
          title: 'Thirty seconds in the market',
          lines: [
            'A: السَّلَامُ عَلَيْكُمْ',
            'B: وَعَلَيْكُمُ السَّلَامُ. مَا اسْمُكَ؟',
            'A: اِسْمِي سَام. وَأَنْتَ؟   B: اِسْمِي كَرِيم',
            'B: مِنْ أَيْنَ أَنْتَ؟   A: أَنَا مِنْ أَمْرِيكَا',
            'A: شُكْرًا   B: عَفْوًا. مَعَ السَّلَامَة',
          ],
        },
      },
      { say: 'Politeness matters as much as grammar. A warm greeting, a please and a thank you take a conversation a long way, even on a thin vocabulary.' },
      { speak: { text: 'اِسْمِي سَام، وَأَنْتَ؟', say: 'ismī Sām, wa-anta? · IS-mee SAAM, wa-AN-ta', means: 'My name is Sam, and you?' } },
      { say: 'If you can, practice with a friend. Two learners can swap the man’s part and the woman’s part, which doubles the practice for free.' },
      { say: 'Keep your recording short. Thirty seconds is plenty: it is easy to replay and easy to repeat until it feels natural.' },
      { say: 'Notice وأنت؟ “and you?” You have it already. A conversation is not a speech: it keeps going back and forth, and that little question hands it back.' },
      {
        lab: {
          title: 'The conversation at the spice stall',
          at: 2,
          intro: 'Back to the spice stall. Abu Karim will talk with you from start to finish. Keep going until he says goodbye.',
          steps: [
            { do: 'Greet him, and answer his greeting', see: 'You say السَّلَامُ عَلَيْكُمْ and he replies وَعَلَيْكُمُ السَّلَامُ. He studies you: a new customer.' },
            {
              do: 'He asks: مَا اسْمُكِ؟',
              ask: 'Your name is Lena. What do you say?',
              replies: ['اِسْمِي لِينَا، وَأَنْتَ؟', 'مَا اسْمُكِ لِينَا؟', 'أَنَا آسِفَة، لِينَا'],
              right: 0,
              why: 'Ismī Līnā says your name, and wa-anta hands the question back. The second is a question and the third says “I am sorry.”',
            },
            { do: 'Ask for the saffron politely', see: 'You say “زَعْفَرَان، مِنْ فَضْلِكَ.” He folds a twist of paper and hands it to you: “تَفَضَّلِي!” That is tafaḍḍalī, the woman’s form of “please, here you are.”' },
            {
              do: 'Say thanks, then decline a second jar',
              ask: 'He offers more. You want no more. What do you say?',
              replies: ['نَعَم، آسِف', 'لَا، شُكْرًا', 'مِنْ فَضْلِكَ، لَا'],
              right: 1,
              why: 'Lā, shukran is the polite “no, thank you.” Naʿam would mean yes, and min faḍlika means please.',
            },
            { do: 'Say goodbye', see: 'مَعَ السَّلَامَة. He waves you off with a smile and says “أَهْلًا وَسَهْلًا” as the next customer steps up.' },
          ],
          record: 'Write the whole conversation from memory in romanization, both sides, in under two minutes.',
          after: 'You just held a conversation in Arabic, start to end. Keep it short and polite, and people will help.',
        },
      },
      {
        say: 'Now check yourself without me. Record the conversation, play it back, and tick a list: the right ending, long vowels held, throat sounds clear.',
        board: {
          title: 'Self-check list',
          lines: [
            'Reply returns the greeting (peace for peace)',
            'Ending right: -ka to a man, -ki to a woman',
            'Long vowels ā ū ī held longer than short ones',
            'ʿayn and ḥā’ from the throat, not a plain a or h',
            'Ends politely: shukran, ʿafwan, maʿa s-salāma',
          ],
        },
      },
      { say: 'You do not need to be certain about gender. Use the form for the person in front of you, and if you are unsure, it is fine to ask.' },
      { say: 'Do it again after one day, two, four, and a week. Reviewing at spreading-out intervals is the most reliable way people remember words for good.' },
      { translate: { ask: 'Write in Arabic or romanization: “Yes.”', accept: ['نعم', 'نَعَم', 'naʿam', 'naam', 'na3am', 'naam', 'naʿm'], hint: 'it starts with na…' } },
      { translate: { ask: 'Write in Arabic or romanization: “No, thank you.”', accept: ['لا شكرا', 'لَا، شُكْرًا', 'la shukran', 'laa shukran', 'lā shukran', 'la shokran'], hint: 'lā … then the word for thanks' } },
      {
        listen: {
          text: 'آسِفَة',
          ask: 'You heard this word with an -a ending. Who is saying it?',
          replies: ['A man, to a woman', 'A woman, saying she is sorry', 'A man, saying thanks'],
          right: 1,
          why: 'Āsifa is “sorry” said by a woman, with the -a ending. A man says āsif.',
        },
      },
      {
        check: {
          ask: 'You ask a woman for something and want to say “please.” Which sentence is right?',
          replies: ['مِنْ فَضْلِكِ', 'مِنْ فَضْلِكَ', 'آسِفَة', 'لَا، شُكْرًا'],
          right: 0,
          why: 'Please to a woman ends in -ki: min faḍliki. The -ka version is for a man, āsifa is sorry, and lā shukran is no thanks.',
        },
      },
      {
        check: {
          ask: 'On your recording you said مِنْ فَضْلِكَ to a woman. What would you fix?',
          replies: ['The ending: it should be -ki', 'The first word', 'Nothing: -ka is for everyone', 'The speed'],
          right: 0,
          why: 'Please to a woman ends in -ki: min faḍliki. A learner’s slip is forgiven, but the ending is easy to fix. Slow speech is fine.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the thirty-second conversation you would like to have in Arabic this week, and with whom.',
          example: 'With my neighbor Sara: as-salāmu ʿalaykum, ismī Sam, wa-anti? anā min Amrīkā, shukran, maʿa s-salāma.',
        },
      },
      { say: 'That is the end of the practice unit. Next, you take this into a real working day: how people use these skills on the job.' },
    ],
    recap: [
      'A conversation keeps passing back: a greeting returns a greeting, a name returns “and you?” (وأنت؟).',
      'Yes is نعم, no is لا; please ends for the person you speak to (-ka or -ki), sorry for the one speaking (āsif or āsifa).',
      'Record yourself and tick a list: the reply, the endings, long vowels, throat sounds, a polite close.',
      'Review at growing gaps: tomorrow, two days later, four, then a week.',
    ],
    words: [
      { term: 'نَعَم (naʿam)', means: 'yes', say: 'NA-am' },
      { term: 'لَا (lā)', means: 'no', say: 'LAA' },
      { term: 'مِنْ فَضْلِكَ (min faḍlika)', means: 'please (to a man)', say: 'min FAD-li-ka' },
      { term: 'مِنْ فَضْلِكِ (min faḍliki)', means: 'please (to a woman)', say: 'min FAD-li-kee' },
      { term: 'آسِف (āsif)', means: 'sorry (a man says)', say: 'AA-sif' },
      { term: 'آسِفَة (āsifa)', means: 'sorry (a woman says)', say: 'AA-si-fa' },
      { term: 'تَفَضَّلْ (tafaḍḍal)', means: 'please, here you are (to a man)', say: 'ta-FAD-dal' },
      { term: 'وَأَنْتَ؟ (wa-anta)', means: 'and you? (to a man)', say: 'wa-AN-ta' },
    ],
    homework: {
      deed: 'Record a 30-second Arabic conversation and tick the self-check list',
      how: '1. Write both sides of the conversation from today in romanization: greeting, name, where from, please, thanks, goodbye.\n2. Record yourself saying both sides on your phone.\n3. Listen once for each item on the self-check list and tick it on paper.\n4. Re-record the weakest part until it passes.\n5. Save the recording and your ticked list. Do the same again in two days and compare.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab101-9',
    title: 'The front desk: welcoming a visitor and knowing your limits',
    minutes: 13,
    goals: [
      'Run a front-desk welcome in Arabic from greeting to “one moment”',
      'Say honestly that you are learning, and call for an interpreter',
      'Hand a coworker a one-page card of phrases that works',
    ],
    steps: [
      {
        say: 'Welcome to the On the Job unit. Now we ask where people use first Arabic for pay. Case one: the front desk of a clinic, a library or a hotel.',
        board: {
          title: 'ARAB 101 · On the Job',
          lines: [
            'Case: you staff a front desk in the U.S.',
            'A visitor greets you in Arabic',
            'Tools: a phrase card, a sign-in sheet, a name tag',
            'Standard: warm, honest, and never pretend',
          ],
        },
      },
      { say: 'You do not need fluency to be useful at a desk. A real greeting in the visitor’s language says: you are welcome here, and someone here tries.' },
      {
        say: 'A desk visit has a shape: greet, welcome, ask the name, ask them to wait, thank them. You already own most of it. Two phrases are new.',
        board: {
          title: 'The front-desk script',
          lines: [
            'السَّلَامُ عَلَيْكُمْ — greeting',
            'مَرْحَبًا بِكَ / بِكِ — welcome (man / woman)',
            'مَا اسْمُكَ؟ / مَا اسْمُكِ؟ — your name?',
            'لَحْظَة، مِنْ فَضْلِكَ — one moment, please',
            'شُكْرًا — thank you',
          ],
        },
      },
      { phrase: { text: 'مَرْحَبًا بِكَ', say: 'marḥaban bika · mar-HA-ban BI-ka', means: 'Welcome (to a man)' } },
      { phrase: { text: 'لَحْظَة، مِنْ فَضْلِكَ', say: 'laḥẓa, min faḍlika · LAH-za, min FAD-li-ka', means: 'One moment, please (to a man)' } },
      { say: 'Bika and biki: the same -ka and -ki you know from ḥāluka. “Welcome to you,” to a man or to a woman. The ending follows the person at your desk.' },
      { speak: { text: 'مَرْحَبًا بِكَ', say: 'marḥaban bika · mar-HA-ban BI-ka', means: 'Welcome (to a man)' } },
      { speak: { text: 'مَرْحَبًا بِكِ', say: 'marḥaban biki · mar-HA-ban BI-kee', means: 'Welcome (to a woman)' } },
      { say: 'One more phrase, and it is about honesty. أنا أتعلم العربية means “I am learning Arabic.” Say it with a smile, and no one expects more than you have.' },
      { phrase: { text: 'أَنَا أَتَعَلَّمُ العَرَبِيَّة', say: 'anā ataʿallamu l-ʿarabiyya · a-NAA a-ta-AL-la-mul a-ra-BEE-ya', means: 'I am learning Arabic' } },
      { speak: { text: 'أَنَا أَتَعَلَّمُ العَرَبِيَّة', say: 'anā ataʿallamu l-ʿarabiyya · a-NAA a-ta-AL-la-mul a-ra-BEE-ya', means: 'I am learning Arabic' } },
      { say: 'Tone matters as much as words. Speak a little slowly, smile, and let the visitor set the pace. If they speak fast, gently gesture to slow down.' },
      { phrase: { text: 'شُكْرًا، مَعَ السَّلَامَة', say: 'shukran, maʿa s-salāma · SHOOK-ran, MA-a s-sa-LAA-ma', means: 'Thank you, goodbye' } },
      {
        say: 'Know the line. A greeting is not an interpreting service. For care, rights, fees or forms, the visitor needs a qualified interpreter, not you.',
        board: {
          title: 'Know your limits',
          lines: [
            'Your Arabic: greeting, name, wait, thanks',
            'Not your job: explaining care, rights, fees, forms',
            'Say لَحْظَة, then call the office interpreter line',
            'Do not ask a child or a bystander to interpret',
          ],
        },
      },
      { say: 'In the U.S., many clinics and public offices must offer a qualified interpreter free to the visitor. Your employer’s policy says how to call one.' },
      { say: 'Sensitive topics cost the most when a word is wrong: a wrong dose, form or promise. A calm “one moment” and the right help is the professional move.' },
      {
        lab: {
          title: 'A visitor at the front desk',
          at: 0,
          intro: 'Come to the demonstration table. It is your front desk today, and the next visitor is already walking up.',
          steps: [
            { do: 'A man in a gray jacket steps up', see: 'He says السَّلَامُ عَلَيْكُمْ and waits. A short line is forming behind him, and the sign-in sheet is on the counter.' },
            {
              do: 'Answer and welcome him',
              ask: 'What do you say?',
              replies: ['وَعَلَيْكُمُ السَّلَامُ، مَرْحَبًا بِكَ', 'وَعَلَيْكُمُ السَّلَامُ، مَرْحَبًا بِكِ', 'مَعَ السَّلَامَة'],
              right: 0,
              why: 'Return the greeting, then welcome a man with -ka: marḥaban bika. The -ki ending is for a woman, and maʿa s-salāma is goodbye.',
            },
            { do: 'Ask his name and write it', see: 'You say مَا اسْمُكَ؟ He answers “اِسْمِي يُوسُف.” You copy it on the sign-in sheet exactly as he says it, then repeat it back. He nods.' },
            {
              do: 'He starts describing a health problem, fast',
              ask: 'You catch one word out of ten. What now?',
              replies: ['Say لَحْظَة and call the office interpreter', 'Guess what he means and fill in the form', 'Ask the teenager behind him to translate'],
              right: 0,
              why: 'You say “one moment” and bring in a qualified interpreter. Guessing risks his care, and a bystander or child should not carry a medical conversation.',
            },
            { do: 'Thank him while you wait', see: 'You say شُكْرًا. He says عَفْوًا and sits. The interpreter’s phone line rings through, and the visit goes the way it should.' },
          ],
          record: 'Write the four phrases you used at the desk and the one thing you did not try to do.',
          after: 'That is a good desk visit: warm in Arabic, honest about your level, and quick to bring in the right help.',
        },
      },
      {
        say: 'Now make it useful to coworkers. A good front-desk card fits one page: four phrases, big letters, the sounds under each, and the interpreter’s number.',
        board: {
          title: 'A one-page card',
          lines: [
            'Four phrases in large Arabic with the sound under each',
            'Welcome (man / woman) and “one moment, please”',
            'The interpreter line number, big and bold',
            'Your name and the date, so it can be updated',
          ],
        },
      },
      { say: 'Keep the card where you can see it, and add a word each week. A phrase card grows like a garden.' },
      { translate: { ask: 'Write in Arabic or romanization: “Welcome” (to a man).', accept: ['مرحبا بك', 'مَرْحَبًا بِكَ', 'marhaban bika', 'marhaba bika', 'marhaban bik', 'marhaba bik', 'marḥaban bika'], hint: 'marḥaban … and the man’s ending' } },
      { translate: { ask: 'Write in Arabic or romanization: “One moment, please” (to a man).', accept: ['لحظة من فضلك', 'لَحْظَة، مِنْ فَضْلِكَ', 'lahza min fadlika', 'lahza min fadlak', 'laḥẓa min faḍlika', 'lahzah min fadlak'], hint: 'laḥẓa … then “please”' } },
      {
        listen: {
          text: 'لَحْظَة، مِنْ فَضْلِكِ',
          ask: 'What is the speaker asking, and of whom?',
          replies: ['A man to sit down', 'A woman to wait a moment', 'A woman to say her name', 'A man to say thank you'],
          right: 1,
          why: 'Laḥẓa is “a moment,” and min faḍliki, with -ki, is “please” to a woman. The speaker asks a woman to wait a moment.',
        },
      },
      {
        check: {
          ask: 'A woman reaches your desk. Which welcome fits?',
          replies: ['مَرْحَبًا بِكَ', 'مَعَ السَّلَامَة', 'مَرْحَبًا بِكِ', 'أَنَا آسِف'],
          right: 2,
          why: 'To a woman the ending is -ki: marḥaban biki. The -ka form is for a man, maʿa s-salāma is goodbye, and āsif means “sorry.”',
        },
      },
      {
        check: {
          ask: 'A visitor describes symptoms in fast Arabic and you catch a few words. What is the right move?',
          replies: ['Nod and write down what you think', 'Say لَحْظَة and get a qualified interpreter', 'Ask his teenage son to explain', 'Wait for him to leave'],
          right: 1,
          why: 'Medical details need a qualified interpreter. Guessing, or putting a child in the middle, risks real harm. “One moment” buys the time.',
        },
      },
      {
        check: {
          ask: 'Why is أنا أتعلم العربية a good thing to say at a desk?',
          replies: ['It replaces the need for an interpreter', 'It means the desk is closed', 'It is honest about your level and still welcoming', 'It sounds like a native speaker'],
          right: 2,
          why: 'It sets the right expectation: friendly, and learning. It does not replace an interpreter, and it makes the visitor’s next sentence easier.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four-line script you would put on a card for your own desk, and name who you would call for an interpreter.',
          example: 'Welcome (bika / biki); your name?; one moment please; thank you. Interpreter: the office’s phone line.',
        },
      },
      { say: 'Next, another desk and another document: names. Getting a name right is the kindest thing a desk can do.' },
    ],
    recap: [
      'A desk visit runs: greet, welcome (مرحبًا بك / بكِ), ask the name, “one moment,” thank.',
      'أنا أتعلم العربية tells the truth about your level and keeps the visit friendly.',
      'Care, rights, fees and forms need a qualified interpreter: say لحظة and call one.',
      'A one-page card of four phrases, the sounds and the interpreter’s number helps the whole team.',
    ],
    words: [
      { term: 'مَرْحَبًا بِكَ (marḥaban bika)', means: 'welcome (to a man)', say: 'mar-HA-ban BI-ka' },
      { term: 'مَرْحَبًا بِكِ (marḥaban biki)', means: 'welcome (to a woman)', say: 'mar-HA-ban BI-kee' },
      { term: 'لَحْظَة (laḥẓa)', means: 'a moment', say: 'LAH-za' },
      { term: 'مُتَرْجِم (mutarjim)', means: 'translator, interpreter', say: 'mu-TAR-jim' },
      { term: 'مَوْعِد (mawʿid)', means: 'appointment', say: 'MAW-id' },
      { term: 'زَائِر (zāʾir)', means: 'visitor', say: 'ZAA-ir' },
      { term: 'العَرَبِيَّة (al-ʿarabiyya)', means: 'Arabic (the language)', say: 'al a-ra-BEE-ya' },
      { term: 'أَنَا أَتَعَلَّمُ (anā ataʿallamu)', means: 'I am learning', say: 'a-NAA a-ta-AL-la-mu' },
    ],
    homework: {
      deed: 'Make a one-page front-desk card and say it aloud to a friend',
      how: '1. On a sheet of paper or in a document, write the four phrases in large Arabic: السلام عليكم, مرحبًا بك / بكِ, لحظة من فضلك, شكرًا.\n2. Under each, add its sound in plain letters and its meaning in English.\n3. Add a line at the bottom: “For anything medical, legal or about money: call the interpreter.”\n4. Read the card aloud to a friend or a family member and ask which phrase sounded least clear. Fix that line.\n5. Keep the card; it is your first work sample.',
      link: 'https://www.ncihc.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab101-10',
    title: 'Names on forms: reading, spelling and respecting a name',
    minutes: 13,
    goals: [
      'Read common Arabic names written with no vowel marks',
      'Record a name the way the person gives it, in a roster',
      'Explain why one Arabic name has several English spellings',
    ],
    steps: [
      {
        say: 'Case two: you are the registrar, the librarian or the teacher with a roster in your hands. The first thing every form asks for is a name.',
        board: {
          title: 'ARAB 101 · Names on forms',
          lines: [
            'Case: a class list, a library card, a sign-in sheet',
            'Tools: a spreadsheet (Excel or Google Sheets), an ID',
            'Standard: record the name as the person gives it',
            'Never “fix” or shorten a name without asking',
          ],
        },
      },
      { say: 'Names are people. Getting a name right is the cheapest kindness at any desk. Getting it wrong again and again tells someone they do not belong.' },
      {
        say: 'Many common names are words you can already read. Start at the right, use the long vowels as your anchors, and watch for ط, ع and ة.',
        board: {
          title: 'Eight common names',
          lines: [
            'أحمد   Aḥmad          علي   ʿAlī',
            'عمر   ʿUmar           كريم   Karīm',
            'يوسف   Yūsuf          سارة   Sāra',
            'فاطمة   Fāṭima        نور   Nūr',
            'Read from the right: heavy ط, throat ع, ending ة',
          ],
        },
      },
      { phrase: { text: 'أَحْمَد', say: 'Aḥmad · AH-mad (breathy h)', means: 'Ahmad (a man’s name)' } },
      { phrase: { text: 'فَاطِمَة', say: 'Fāṭima · FAA-ti-ma (heavy t)', means: 'Fatima (a woman’s name)' } },
      { phrase: { text: 'يُوسُف', say: 'Yūsuf · YOO-suf', means: 'Yusuf (a man’s name)' } },
      { phrase: { text: 'عُمَر', say: 'ʿUmar · OO-mar (squeeze the throat)', means: 'Umar (a man’s name)' } },
      { say: 'In أحمد the alif carries the hamza, the catch at the start. Then the breathy ح, then م, then د. Four letters, one name.' },
      { speak: { text: 'عَلِي', say: 'ʿAlī · a-LEE', means: 'Ali (a man’s name)' } },
      { speak: { text: 'كَرِيم', say: 'Karīm · ka-REEM', means: 'Karim (a man’s name)' } },
      { speak: { text: 'سَارَة', say: 'Sāra · SAA-ra', means: 'Sara (a woman’s name)' } },
      {
        say: 'Now the English side. One Arabic name often has several English spellings. محمد appears as Muhammad, Mohammed, Mohamed and more, and all are one name.',
        board: {
          title: 'One name, many spellings',
          lines: [
            'محمد   م + ح + م + د   (four letters)',
            'Muhammad · Mohammed · Mohamed · Mohamad',
            'يوسف   Yusuf · Yousef · Youssef',
            'عمر   Umar · Omar',
            'The Arabic stays; the English is a guess at the sounds',
          ],
        },
      },
      { say: 'Why so many? English has no letters for ʿ or ḥ, and the short vowels are not written, so every writer guesses. No guess is wrong.' },
      { say: 'At a desk: official forms follow the spelling on the passport or ID. For everything else, ask how they spell it. Check your own organization’s rule.' },
      {
        say: 'In Excel or Google Sheets, keep columns for what the person says, the ID spelling and how to say it. Arabic script pastes in and shows right to left.',
        board: {
          title: 'The roster sheet',
          lines: [
            'Name as the person spells it (English)',
            'Name in Arabic script, if they give it',
            'How to say it, in your own plain letters',
            'ID spelling, only if the form needs it',
          ],
        },
      },
      { say: 'A class list is personal data. Keep it where only the people who need it can open it, and share it only the way your workplace allows.' },
      {
        lab: {
          title: 'The class list at the reed pen desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has a class list with the names written only in Arabic. You are the one filling the roster.',
          steps: [
            {
              do: 'Read the first card: يوسف',
              ask: 'Which name is it?',
              replies: ['Yūsuf', 'Karīm', 'Sāra'],
              right: 0,
              why: 'Y, long ū, s, f: Yūsuf. The و is a long ū, and there is no heavy or throat letter to confuse it with the others.',
            },
            {
              do: 'Read the second card: فاطمة',
              ask: 'It has a heavy letter and ends in ة. Whose card is it?',
              replies: ['Nūr', 'Fāṭima', 'Sāra'],
              right: 1,
              why: 'F, long ā, heavy ṭ, m, and the ending -a: Fāṭima. The ending ة tells you it ends in an “-a” sound.',
            },
            {
              do: 'A student says: “Please write it Mohammed.”',
              ask: 'What do you do?',
              replies: ['Write it exactly as he says, because it is his name', 'Write the most common spelling, Muhammad', 'Write both and let the system choose'],
              right: 0,
              why: 'The person’s own spelling is the right one. Changing it, even to a more common version, tells him his name is a problem.',
            },
            {
              do: 'A second student’s ID says “Youssef,” but she says “Yusuf”',
              ask: 'Which goes on the official line of the form?',
              replies: ['The ID spelling, with her own in the notes', 'Whichever is shorter', 'The one that looks right to you'],
              right: 0,
              why: 'Official records follow the ID, and her preferred spelling goes in a notes column, so she is both correct and respected.',
            },
            { do: 'Save the sheet', see: 'Yasmin checks that the Arabic column shows right to left and that the “how to say it” notes are filled in. “شُكْرًا,” she says.' },
          ],
          record: 'Write one name from today in Arabic, in two English spellings, and the spelling you would put on an official form.',
          after: 'That is a good roster: respectful, accurate and easy for the next person to read.',
        },
      },
      { say: 'When you meet a new name, write its sound in your own plain letters on the roster, so next week you say it right and not almost right.' },
      { say: 'Ask, don’t guess. “How do you say your name?” in English is enough. Then repeat it and let the person correct you.' },
      { translate: { ask: 'Write in Arabic or romanization: “My name is Yusuf.”', accept: ['اسمي يوسف', 'اِسْمِي يُوسُف', 'ismi yusuf', 'ismee yusuf', 'ismi yousef', 'ismi youssef', 'ismi yūsuf'], hint: 'ismī … then the name' } },
      { translate: { ask: 'Write the name “Fatima” in Arabic or romanization.', accept: ['فاطمة', 'فَاطِمَة', 'fatima', 'fatimah', 'fāṭima', 'faatima'], hint: 'it ends in -a, written with ة' } },
      {
        listen: {
          text: 'كَرِيم',
          ask: 'Which name did you hear?',
          replies: ['Nūr', 'ʿUmar', 'Karīm', 'Sāra'],
          right: 2,
          why: 'It begins with a plain k, then a long ī, then m: Karīm. ʿUmar starts with the throat ʿ, and Nūr starts with n.',
        },
      },
      {
        check: {
          ask: 'Why does محمد have several English spellings?',
          replies: ['People often spell it wrong', 'English has no exact letters for its sounds, and short vowels are not written', 'It has several Arabic spellings', 'They are different names'],
          right: 1,
          why: 'English writers guess at the ʿ, ḥ and short vowels. The Arabic stays محمد, and any reasonable English spelling is right.',
        },
      },
      {
        check: {
          ask: 'A patron says his name is “Omar.” What is the best step for a library card?',
          replies: ['Write it exactly as he spells it', 'Change it to “Umar,” which is more correct', 'Ask him to use his passport name everywhere', 'Write only the first letter'],
          right: 0,
          why: 'His spelling is his name. Use official ID spelling only where an official record needs it, and put the difference in notes.',
        },
      },
      {
        check: {
          ask: 'Which column does a good roster NOT need?',
          replies: ['The name as the person spells it', 'The ID spelling, if the form requires it', 'A note on how to say the name', 'A guess at where the person is from'],
          right: 3,
          why: 'A roster records what people tell you. A guess about origin is neither needed nor respectful, and it can be wrong.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you record an Arabic name so the person is respected and the record is correct?',
          look: ['ask', 'spell', 'ID', 'respect'],
          model: 'I ask how the person spells and says it and record that, keep the ID spelling for official lines, and never change or guess.',
        },
      },
      { say: 'Next, you write to a real person: the message you send, and how to check it before it goes out.' },
    ],
    recap: [
      'Common names like أحمد, علي, عمر and فاطمة can be read from their letters, with the long vowels as anchors.',
      'One Arabic name has many English spellings because English guesses at ʿ, ḥ and the unwritten short vowels.',
      'Record the name the way the person gives it; use ID spelling for official lines and keep the difference in notes.',
      'Treat a roster as personal data, and never guess a person’s origin or background.',
    ],
    words: [
      { term: 'أَحْمَد (Aḥmad)', means: 'Ahmad, a man’s name', say: 'AH-mad' },
      { term: 'عَلِي (ʿAlī)', means: 'Ali, a man’s name', say: 'a-LEE' },
      { term: 'عُمَر (ʿUmar)', means: 'Umar, a man’s name', say: 'OO-mar' },
      { term: 'كَرِيم (Karīm)', means: 'Karim, a man’s name', say: 'ka-REEM' },
      { term: 'يُوسُف (Yūsuf)', means: 'Yusuf, a man’s name', say: 'YOO-suf' },
      { term: 'سَارَة (Sāra)', means: 'Sara, a woman’s name', say: 'SAA-ra' },
      { term: 'فَاطِمَة (Fāṭima)', means: 'Fatima, a woman’s name', say: 'FAA-ti-ma' },
      { term: 'نُور (Nūr)', means: 'Nur, a name for either (also “light”)', say: 'NOOR' },
      { term: 'قَائِمَة (qāʾima)', means: 'list', say: 'QAA-i-ma' },
    ],
    homework: {
      deed: 'Build a mini roster of eight names in a spreadsheet',
      how: '1. In Excel or Google Sheets, make four columns: name as spelled, Arabic script, how to say it, notes.\n2. Fill eight rows from names you know or have seen: public figures, authors, characters, or people who say you may use their name.\n3. For each, write the Arabic script and your best plain-letters sound. Mark any you are unsure of.\n4. If you can, ask someone with an Arabic name how they spell it and say it, and update that row.\n5. Check that the Arabic column shows right to left, and save the sheet on your own device. Do not share a list of real people’s names without their say-so.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab101-11',
    title: 'Typing Arabic and checking a message before it goes out',
    minutes: 13,
    goals: [
      'Add an Arabic keyboard and type a short message that reads right to left',
      'Spot the usual slips in a message before it is sent',
      'Say why a person who knows Arabic checks anything that matters',
    ],
    steps: [
      {
        say: 'Case three: your manager asks you to send a short welcome message in Arabic to a customer or a new volunteer. You can do it, with a careful check.',
        board: {
          title: 'ARAB 101 · A message that goes out',
          lines: [
            'Case: a welcome text or note in Arabic',
            'Tools: a phone or computer keyboard, a document, a friend',
            'Standard: type it, test it, have it checked',
            'Never send what you cannot read',
          ],
        },
      },
      { say: 'First the keyboard. On most phones you add Arabic in keyboard settings, and a globe key switches. On a computer, use the language settings.' },
      { say: 'On the Arabic keyboard you type the letters in order, from the first letter of the word. The screen joins them, so you never draw a join.' },
      {
        say: 'Here is a short, polite message: a welcome and thanks, for a man and for a woman. Marks are shown for you; a normal message leaves them off.',
        board: {
          title: 'A welcome message',
          lines: [
            'مَرْحَبًا بِكَ، شُكْرًا لَكَ   (to a man)',
            'marḥaban bika, shukran laka',
            'مَرْحَبًا بِكِ، شُكْرًا لَكِ   (to a woman)',
            'marḥaban biki, shukran laki',
            'Short and polite beats long and wrong',
          ],
        },
      },
      { phrase: { text: 'شُكْرًا لَكَ', say: 'shukran laka · SHOOK-ran LA-ka', means: 'Thank you (to a man)' } },
      { phrase: { text: 'شُكْرًا لَكِ', say: 'shukran laki · SHOOK-ran LA-kee', means: 'Thank you (to a woman)' } },
      { phrase: { text: 'مَرْحَبًا بِكَ', say: 'marḥaban bika · mar-HA-ban BI-ka', means: 'Welcome (to a man)' } },
      { phrase: { text: 'مَرْحَبًا بِكِ', say: 'marḥaban biki · mar-HA-ban BI-kee', means: 'Welcome (to a woman)' } },
      { say: 'Lak-a and lak-i mean “to you,” with the same -ka and -ki endings. شكرًا لك is a full “thank you”: thanks to you.' },
      { speak: { text: 'شُكْرًا لَكِ', say: 'shukran laki · SHOOK-ran LA-kee', means: 'Thank you (to a woman)' } },
      { speak: { text: 'شُكْرًا لَكَ', say: 'shukran laka · SHOOK-ran LA-ka', means: 'Thank you (to a man)' } },
      { speak: { text: 'مَرْحَبًا بِكِ', say: 'marḥaban biki · mar-HA-ban BI-kee', means: 'Welcome (to a woman)' } },
      {
        say: 'A surprise: real texts usually leave out the short-vowel marks, so the man’s and the woman’s forms look the same. Context tells the reader.',
        board: {
          title: 'The marks and the endings',
          lines: [
            'Plain text:  بك   لك   (the same for him and for her)',
            'Marked:  بِكَ   لَكَ   (to a man)',
            'Marked:  بِكِ   لَكِ   (to a woman)',
            'Real messages leave the marks off',
            'Learners add them to be clear: many keyboards hide them',
          ],
        },
      },
      {
        say: 'Before you press send, run this list. It takes thirty seconds and catches nearly everything a beginner gets wrong.',
        board: {
          title: 'Before you press send',
          lines: [
            'Reads right to left on the real screen',
            'Every dot where it belongs',
            'Ending fits the person, or is left unmarked',
            'English names and numbers did not jump out of place',
            'Someone who knows Arabic has looked at it',
          ],
        },
      },
      { say: 'A translation app gives a draft, and drafts can be wrong, especially in endings, names and tone. Send nothing it wrote unless a person checks it.' },
      { say: 'For safety, legal or medical messages, never send machine text alone. A trained translator is the standard; your employer can reach one.' },
      { say: 'Mixed text can look odd: an English name or phone number inside Arabic may move, and a comma may land on the wrong side. Check the real screen.' },
      {
        lab: {
          title: 'Yasmin checks your draft',
          at: 1,
          intro: 'Come to the reed pen desk. You have typed a welcome to a new volunteer, Dina. Yasmin will read it with you before it goes out.',
          steps: [
            { do: 'Show Yasmin your draft', see: 'You typed مَرْحَبًا بِكَ، شُكْرًا لَكَ. She reads it right to left, pen in hand, and stops at the ends of the words.' },
            {
              do: 'Ask what she spotted',
              ask: 'Dina is a woman. What does Yasmin point out?',
              replies: ['The endings are the man’s forms, -ka', 'The message is written left to right', 'The message has no dots'],
              right: 0,
              why: 'Bika and laka are for a man. For Dina the message needs biki and laki, or the marks left off so the context carries it.',
            },
            { do: 'Fix both endings', see: 'You retype it: مَرْحَبًا بِكِ، شُكْرًا لَكِ. Yasmin ticks it: the endings now fit the woman who will read it.' },
            {
              do: 'Add Dina’s name in English letters',
              ask: 'The comma jumps to the wrong side of her name. What is the best fix?',
              replies: ['Write her name in Arabic letters, دينا, or recheck on screen', 'Ignore it, nobody will notice', 'Delete the comma and the name'],
              right: 0,
              why: 'Mixed scripts can reorder punctuation. Writing the name in Arabic letters, or checking the real screen and adjusting, keeps the message clean.',
            },
            { do: 'Send the test to Yasmin’s phone', see: 'She reads it aloud, smiling, and says it looks right on her screen too. Now it can go to Dina, with Yasmin’s tick on it.' },
          ],
          record: 'Write your own pre-send checklist for a message in Arabic: three items.',
          after: 'That is the habit of a professional: type, test, and have a person check what matters.',
        },
      },
      { say: 'Keep a file of messages that have been checked, and reuse them. A checked message is a template, and templates are how teams stay accurate.' },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you” (to a woman).', accept: ['شكرا لك', 'شُكْرًا لَكِ', 'shukran laki', 'shukran lak', 'shukran laka', 'shokran lek', 'shukran laky'], hint: 'shukran … and “to you”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Welcome” (to a woman).', accept: ['مرحبا بك', 'مَرْحَبًا بِكِ', 'marhaban biki', 'marhaban bik', 'marhaba biki', 'marhaba bik', 'marhaban bika'], hint: 'marḥaban … and -ki' } },
      {
        listen: {
          text: 'مَرْحَبًا بِكِ',
          ask: 'Who is being welcomed?',
          replies: ['A man', 'A woman', 'A group of people', 'Nobody'],
          right: 1,
          why: 'The ending -ki, in biki, is for one woman. A man would hear -ka. Notice that written without marks, the two look the same.',
        },
      },
      {
        check: {
          ask: 'You type مرحبا بك to a woman you know well, with no marks. Is it wrong?',
          replies: ['Yes, ك can never be used for a woman', 'No: unmarked, the man’s and woman’s forms look the same, and context tells the reader', 'Yes, it is missing a dot', 'No, because apps fix it automatically'],
          right: 1,
          why: 'Without short-vowel marks, بك serves both. Writers add marks only where it could confuse, and a message to a known person is clear.',
        },
      },
      {
        check: {
          ask: 'What is the best final step before sending an important message in Arabic?',
          replies: ['Run it through a translation app once more', 'Send it and wait for corrections', 'Have a person who knows Arabic read it', 'Add more words to be safe'],
          right: 2,
          why: 'A person who knows Arabic catches wrong endings, awkward tone and mistakes an app will miss. Extra words only add more chances to be wrong.',
        },
      },
      {
        check: {
          ask: 'Which habit keeps the joins right when you type Arabic?',
          replies: ['Draw each join by hand', 'Add a space between the letters', 'Type from left to right', 'Type the letters in order and let the keyboard join them'],
          right: 3,
          why: 'The keyboard chooses each letter’s joined shape for you. You type in reading order, with no spaces or hand-drawn joins.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three-line checklist you will run before sending any message in Arabic, in your own words.',
          example: 'Right to left on the screen; endings and dots right; a person who knows Arabic has read it.',
        },
      },
      { say: 'One more case next: a stockroom, where reading a label correctly is a matter of safety.' },
    ],
    recap: [
      'On an Arabic keyboard you type the letters in reading order and the screen joins them.',
      'Real messages usually leave out short-vowel marks, so بك and لك look the same for a man and a woman.',
      'Before sending: right to left on screen, dots right, endings fit, English names and numbers checked.',
      'A translation app is a draft; a person who knows Arabic checks anything that matters.',
    ],
    words: [
      { term: 'رِسَالَة (risāla)', means: 'message, letter', say: 'ri-SAA-la' },
      { term: 'هَاتِف (hātif)', means: 'phone', say: 'HAA-tif' },
      { term: 'لَوْحَة (lawḥa)', means: 'board, sign', say: 'LAW-ha' },
      { term: 'كِتَابَة (kitāba)', means: 'writing', say: 'ki-TAA-ba' },
      { term: 'لَوْحَة المَفَاتِيح (lawḥat al-mafātīḥ)', means: 'keyboard', say: 'LAW-hat al ma-fa-TEEH' },
      { term: 'شُكْرًا لَكَ (shukran laka)', means: 'thank you (to a man)', say: 'SHOOK-ran LA-ka' },
      { term: 'شُكْرًا لَكِ (shukran laki)', means: 'thank you (to a woman)', say: 'SHOOK-ran LA-kee' },
      { term: 'لَكَ / لَكِ (laka / laki)', means: 'to you (man / woman)', say: 'LA-ka / LA-kee' },
    ],
    homework: {
      deed: 'Type, test and send a checked three-line Arabic message',
      how: '1. Add an Arabic keyboard to your phone or computer in its settings.\n2. Type a three-line message: a welcome, thanks and goodbye, to a real person or to yourself.\n3. Paste it into a document and read it right to left. Check dots, endings and any English name.\n4. If you can, ask someone who knows Arabic to read it. If not, compare it with a translation app, as a second opinion only.\n5. Keep the final text and a note of anything that was changed.',
      link: 'https://translate.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab101-12',
    title: 'Shelf labels and inventory: reading what is in the crate',
    minutes: 13,
    goals: [
      'Read ten common food labels written with no vowel marks',
      'Fill an inventory sheet with the Arabic, its sound and the English',
      'Say what you must never guess from a label',
    ],
    steps: [
      {
        say: 'Case four: you stock shelves at a grocery that sells Middle Eastern foods. A delivery arrives, and the labels on the crates are in Arabic.',
        board: {
          title: 'ARAB 101 · The stockroom',
          lines: [
            'Case: a delivery with Arabic labels',
            'Tools: an inventory sheet (Excel or Google Sheets)',
            'Standard: record what you can read; flag the rest',
            'Never guess an ingredient or an allergen',
          ],
        },
      },
      { say: 'Most labels name the product in big letters. That big word is usually one you can read from the letters you know, with long vowels as anchors.' },
      {
        say: 'Ten words from the shelf. Read each from the right, check it against the sound, and notice the clues: a long vowel, a throat letter, a final ة.',
        board: {
          title: 'Ten words from the shelf',
          lines: [
            'قهوة qahwa coffee   ·   سكر sukkar sugar',
            'شاي shāy tea   ·   ماء māʾ water',
            'ملح milḥ salt   ·   أرز aruzz rice',
            'عسل ʿasal honey   ·   زيت zayt oil',
            'تمر tamr dates   ·   خبز khubz bread',
          ],
        },
      },
      { phrase: { text: 'سُكَّر', say: 'sukkar · SUK-kar', means: 'sugar' } },
      { phrase: { text: 'شَاي', say: 'shāy · SHAAY', means: 'tea' } },
      { phrase: { text: 'عَسَل', say: 'ʿasal · A-sal (squeeze the throat)', means: 'honey' } },
      { phrase: { text: 'زَيْت', say: 'zayt · ZAYT', means: 'oil' } },
      { say: 'Two things to notice. In سكر the k is doubled, said sukkar; the doubling mark is for ARAB 102. And ماء ends in the hamza: māʾ, a small catch.' },
      { speak: { text: 'مِلْح', say: 'milḥ · MILH (breathy h)', means: 'salt' } },
      { speak: { text: 'تَمْر', say: 'tamr · TAMR', means: 'dates' } },
      { speak: { text: 'مَاء', say: 'māʾ · MAA-a (a small catch)', means: 'water' } },
      { say: 'Rice, أرز, can also be written رز, ruzz. Both are right. Spelling varies by region: when a label differs from your list, match the letters.' },
      { say: 'Labels may use either set of digits: 0 to 9 as in English, or ٠ ١ ٢ ٣. ARAB 103 teaches the second set. Digits still read left to right.' },
      {
        say: 'Now the safety line. If a customer asks about nuts, milk or gluten, never answer from a half-read label. Check the English panel or ask.',
        board: {
          title: 'Never guess',
          lines: [
            'Ingredients and allergies need the exact words',
            'Half-read? Do not say “it’s fine”',
            'Read the English panel, or ask a coworker or supplier',
            'Unclear expiry date? Set it aside and ask',
          ],
        },
      },
      { say: 'In the U.S., packaged foods carry an English ingredient list naming major allergens. Use it, and ask your manager how your store answers questions.' },
      { say: 'Dates differ too. 03/04 can be March 4 or April 3. When an expiry date is unclear, do not guess: set the item aside and ask.' },
      {
        lab: {
          title: 'The restock list at the spice stall',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim has a delivery of crates and a restock list. You read the labels and fill the sheet.',
          steps: [
            { do: 'Read the first crate: شاي', see: 'A red tin of black tea. The first letter is sh with three dots, then the long ā, then ي. You write it on the sheet: Arabic, “shāy,” English “tea.”' },
            {
              do: 'Read the second crate: زيت',
              ask: 'Which product is it?',
              replies: ['Oil (zayt)', 'Sugar (sukkar)', 'Salt (milḥ)'],
              right: 0,
              why: 'Z, then ي after a short a, read “ay,” then t: zayt, oil. It is not the long ī you met in unit 1.',
            },
            {
              do: 'Read the third crate: عسل',
              ask: 'It starts with a throat letter. Which product is it?',
              replies: ['Dates', 'Honey', 'Rice'],
              right: 1,
              why: 'ʿ, s, l: ʿasal, honey. The squeezed ʿayn at the start gives it away.',
            },
            {
              do: 'A shopper points at a jar you half read',
              ask: 'She asks if it has nuts. What do you say?',
              replies: ['“No nuts, I can read it”', '“Let me check the ingredient list and ask a coworker”', '“Honey never has nuts”'],
              right: 1,
              why: 'A half-read label is not an answer. You check the English panel and a colleague, because an allergy is a safety matter.',
            },
            { do: 'Hand the sheet to Abu Karim', see: 'He runs a finger down the columns, ticks each item and circles the one you flagged “could not read.” “جَيِّد,” he says. Good.' },
          ],
          record: 'Write one label you could read, one you flagged, and what you did about the flagged one.',
          after: 'That is a careful stock clerk: reads what is readable, flags the rest, and never guesses about safety.',
        },
      },
      {
        say: 'The sheet is where your work lives. One row a product, and a column for what you could not read, so nothing is lost or guessed.',
        board: {
          title: 'The inventory sheet',
          lines: [
            'Arabic label  |  Sounds like  |  English name',
            'Count  |  Expiry date  |  Flag: could not read',
            'One row per product; keep the Arabic as written',
            'Use the same spelling every time',
          ],
        },
      },
      {
        say: 'Finish with a short note to your manager: what arrived, what you could not read, and what you need. That is the result a boss wants to see.',
        board: {
          title: 'A handoff note',
          lines: [
            'Arrived: 8 of 10 items read and counted',
            'Could not read: 1 jar, small print only in Arabic',
            'Needs: a coworker or the supplier to read it',
            'Set aside until then; not on the shelf',
          ],
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “tea.”', accept: ['شاي', 'شَاي', 'shay', 'shai', 'shaay', 'shaai', 'chay'], hint: 'three-dot s, long ā, then ي' } },
      { translate: { ask: 'Write in Arabic or romanization: “honey.”', accept: ['عسل', 'عَسَل', 'asal', 'ʿasal', '3asal', 'assal'], hint: 'it starts with the throat letter ʿ' } },
      {
        listen: {
          text: 'مِلْح',
          ask: 'Which product is it?',
          replies: ['Sugar', 'Oil', 'Salt', 'Tea'],
          right: 2,
          why: 'Milḥ is salt: m, i, l, then the breathy ḥ. Sugar is sukkar and oil is zayt.',
        },
      },
      {
        check: {
          ask: 'Why can the word for rice appear as both أرز and رز?',
          replies: ['One of them means flour', 'Spelling varies by region and style, and both are rice', 'One of them is a mistake', 'It depends on the dots'],
          right: 1,
          why: 'Both are rice, and regional spelling varies. Match the letters on the label to your list, not the picture on the box.',
        },
      },
      {
        check: {
          ask: 'Which sheet columns best record a delivery?',
          replies: ['Only the English name', 'Only the count', 'Arabic label, sound, English, count, and a flag for “could not read”', 'Only the supplier’s name'],
          right: 2,
          why: 'Keeping the Arabic, how to say it and the English, plus a flag, means nothing is guessed and the next person can follow what you did.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you handle an Arabic label you can only partly read?',
          look: ['English', 'ask', 'guess', 'flag'],
          model: 'I read what I can, flag the rest, check the English panel or ask a coworker, and never guess about ingredients, allergies or dates.',
        },
      },
      { say: 'That is the working unit. The last unit is yours: a project, built in four sittings, that you keep and can show.' },
    ],
    recap: [
      'Big label words like شاي, عسل, زيت and ملح can be read from the letters you know.',
      'Spelling varies: أرز and رز are both rice, so match the letters on the label.',
      'Never guess about ingredients, allergies or dates: read the English panel, ask, or set it aside.',
      'Record the Arabic, its sound, the English, the count and a “could not read” flag, and hand a short note to your manager.',
    ],
    words: [
      { term: 'سُكَّر (sukkar)', means: 'sugar', say: 'SUK-kar' },
      { term: 'شَاي (shāy)', means: 'tea', say: 'SHAAY' },
      { term: 'مَاء (māʾ)', means: 'water', say: 'MAA-a' },
      { term: 'مِلْح (milḥ)', means: 'salt', say: 'MILH' },
      { term: 'أَرُزّ (aruzz)', means: 'rice', say: 'a-RUZZ' },
      { term: 'عَسَل (ʿasal)', means: 'honey', say: 'A-sal' },
      { term: 'زَيْت (zayt)', means: 'oil', say: 'ZAYT' },
      { term: 'تَمْر (tamr)', means: 'dates', say: 'TAMR' },
    ],
    homework: {
      deed: 'Photograph eight Arabic labels and build a mini inventory',
      how: '1. Visit a grocery that carries Middle Eastern foods (ask a staff member before you take photos), or open an online grocer’s product pages, and photograph or screenshot eight labels with Arabic names.\n2. In Excel or Google Sheets, make columns: Arabic label, sounds like, English name, flag.\n3. Fill each row. Use the words from this lesson where you can.\n4. Put a flag on anything you could not read, and write what you would do about it.\n5. Write a three-line handoff note to an imaginary manager. Save the sheet and the note.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab101-13',
    title: 'Your project, step 1: plan an Arabic welcome sheet',
    minutes: 13,
    goals: [
      'Choose the place and the people your welcome sheet is for',
      'Pick twelve phrases that fit that place, from what you know',
      'Name your checker and set a date for each step',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. Now you make one real thing: a one-page Arabic welcome sheet, for a real place, that you can keep and show to anyone.',
        board: {
          title: 'ARAB 101 · Your Project',
          lines: [
            'One project, four lessons, yours to keep',
            'The project: a one-page Arabic welcome sheet',
            'For a real place and real people you know',
            'Plan, build, check, finish: one sitting each',
          ],
        },
      },
      { say: 'Why a welcome sheet? It uses all you have learned: letters, sounds, greetings, endings and honest limits. And it is useful the day it is done.' },
      {
        say: 'First, the place. Choose somewhere real: your job, a club, your home for guests, a friend’s shop. If the place is not yours, ask permission first.',
        board: {
          title: 'Pick the place',
          lines: [
            'Your workplace: a front desk or a shop counter',
            'A club, a team or a study group',
            'Your building’s lobby or your own front door',
            'A friend’s shop or café, with permission',
            'Somewhere you can really put it up or hand it out',
          ],
        },
      },
      { say: 'Then the readers. Who will actually look at this sheet? A visitor who reads Arabic, and coworkers who do not. A bilingual sheet serves both.' },
      {
        say: 'Choose twelve phrases, no more. Twelve you can say well beat forty you cannot. Take them from your own lessons so you can read and say every one.',
        board: {
          title: 'Twelve phrases to choose from',
          lines: [
            'Greet: السلام عليكم · مرحبًا بك / بكِ',
            'Names: ما اسمك؟ · اسمي …',
            'Care: كيف حالك؟ · بخير، الحمد لله',
            'Manners: شكرًا · عفوًا · من فضلك · لحظة',
            'Close: مع السلامة · أنا أتعلم العربية',
          ],
        },
      },
      { phrase: { text: 'السَّلَامُ عَلَيْكُمْ', say: 'as-salāmu ʿalaykum · as-sa-LAA-moo a-LAY-koom', means: 'Peace be upon you' } },
      { phrase: { text: 'مَا اسْمُكَ؟', say: 'mā ismuka? · maa IS-moo-ka', means: 'What is your name? (to a man)' } },
      { phrase: { text: 'بِخَيْر، الحَمْدُ لِلَّه', say: 'bi-khayr, al-ḥamdu lillāh · bi-KHAYR, al-HAM-doo lil-LAAH', means: 'Fine, thank God' } },
      { phrase: { text: 'مَعَ السَّلَامَة', say: 'maʿa s-salāma · MA-a s-sa-LAA-ma', means: 'Goodbye' } },
      { say: 'Say each phrase aloud as you choose it. If you cannot read it and say it yet, it is not one of the twelve. Practice it first, and add it later.' },
      { speak: { text: 'مَا اسْمُكِ؟', say: 'mā ismuki? · maa IS-moo-kee', means: 'What is your name? (to a woman)' } },
      { speak: { text: 'بِخَيْر، الحَمْدُ لِلَّه', say: 'bi-khayr, al-ḥamdu lillāh · bi-KHAYR, al-HAM-doo lil-LAAH', means: 'Fine, thank God' } },
      { speak: { text: 'مَعَ السَّلَامَة', say: 'maʿa s-salāma · MA-a s-sa-LAA-ma', means: 'Goodbye' } },
      { say: 'Pick for the place. A café wants قهوة and شاي, a library wants مكتبة and كتاب, a clinic wants موعد and لحظة. One or two place words make it yours.' },
      {
        say: 'Your plan is one page. It names the place, the twelve phrases, a checker, four dates and what “done” means. Then you cannot drift.',
        board: {
          title: 'The plan page',
          lines: [
            'Place, and who it is for',
            'The twelve phrases, grouped',
            'The checker: a real person, by name',
            'Four dates: plan, build, check, finish',
            'What “done” means: printed, posted, recorded',
          ],
        },
      },
      { say: 'Name the checker now. A native speaker is best: a friend, neighbor or teacher. If you know none, ask an instructor or a language-exchange partner.' },
      { say: 'Dates matter. Put four dates on the plan, a few days apart. A project with no dates stays an idea, and an idea is not a sheet on a wall.' },
      { say: 'Keep it small enough to finish. A finished one-page sheet is a real project. An unfinished forty-page booklet is only a nice idea.' },
      {
        lab: {
          title: 'A sheet for Abu Karim’s stall',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim wants a welcome sheet for his stall, and you are planning it with him.',
          steps: [
            { do: 'Hear what he wants', see: 'He says: “Customers come from everywhere. Give me one page, so my niece can greet people while I weigh saffron.” He leans on the counter and waits for your first question.' },
            {
              do: 'Ask your first question',
              ask: 'What do you ask him before anything else?',
              replies: ['Who will read it, and where it will stand', 'What color he likes', 'How many pages he wants'],
              right: 0,
              why: 'The readers and the place decide everything: the size of the letters, the words and where to put it. Color comes last.',
            },
            {
              do: 'Choose the place words',
              ask: 'Which words belong on a spice stall’s sheet?',
              replies: ['قَهْوَة، شَاي، عَسَل', 'مَكْتَبَة، كِتَاب، بَنْك', 'مَوْعِد، زَائِر، مُتَرْجِم'],
              right: 0,
              why: 'Coffee, tea and honey are what his customers see. The others suit a library, a bank or an office, so they would be wrong here.',
            },
            {
              do: 'He asks for thirty phrases',
              ask: 'What do you say?',
              replies: ['“Yes, more is always better.”', '“Twelve checked phrases will be used; thirty will not.”', '“Only the word for hello.”'],
              right: 1,
              why: 'A short sheet is used. A long one is skipped, and every extra phrase is another chance for a slip.',
            },
            { do: 'Agree on a checker and a date', see: 'He points across the room: “Yasmin reads Arabic better than I write it.” You write her name on your plan, with a date for her to look at version one.' },
          ],
          record: 'Write the plan for your own sheet in five lines: place, readers, check-in person, four dates, what “done” means.',
          after: 'That is a plan: one place, twelve phrases, a named checker and dates. Now you can build.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I am learning Arabic.”', accept: ['أنا أتعلم العربية', 'أَنَا أَتَعَلَّمُ العَرَبِيَّة', 'ana ataallam al arabiyya', 'ana ataʿallamu l-ʿarabiyya', 'ana ata3allam al 3arabiyya', 'ana ataallamu alarabiyya'], hint: 'anā … then “I learn”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Goodbye.”', accept: ['مع السلامة', 'مَعَ السَّلَامَة', 'maʿa s-salāma', 'maa salama', 'ma3a salama', 'maa assalama', 'ma salama'], hint: 'with … peace' } },
      {
        listen: {
          text: 'بِخَيْر، الحَمْدُ لِلَّه',
          ask: 'What is the speaker saying?',
          replies: ['Goodbye, with peace', 'Welcome, come in', 'Fine, thank God'],
          right: 2,
          why: 'Bi-khayr is “fine” and al-ḥamdu lillāh is “thank God.” Together they are the usual answer to “How are you?”',
        },
      },
      {
        check: {
          ask: 'Which plan is the better first project?',
          replies: ['A forty-page Arabic guide to a whole town', 'A one-page sheet of twelve phrases for one place, with a named checker', 'A sheet of phrases you have not yet learned', 'A recording with no text'],
          right: 1,
          why: 'Small, real and checked is finishable and useful. The others are too big, too unknown, or leave no one able to check them.',
        },
      },
      {
        check: {
          ask: 'Why name a checker in the plan, before you start building?',
          replies: ['So you can skip checking', 'So you can say it is perfect', 'So someone is ready to catch slips you cannot see', 'So the sheet can be longer'],
          right: 2,
          why: 'Everyone misses their own slips. A checker named in advance has a date, and the project does not stall waiting for one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your project plan in five lines: the place, who reads it, your twelve phrases (or the first six), your checker, and the date you finish.',
          example: 'My job’s front desk; visitors and coworkers; greetings, name, thanks, goodbye; checker: my friend Dina; done by Sunday.',
        },
      },
      { say: 'Next time you build the sheet and record your own voice. Bring your plan and your notes.' },
    ],
    recap: [
      'The project is a one-page Arabic welcome sheet for a real place, with twelve phrases chosen from what you can already read and say.',
      'Pick the place and the readers first; they decide the words and the size of the letters.',
      'Keep it small: twelve phrases you can say well beat forty you cannot.',
      'Name a real checker and four dates in the plan, and say what “done” means.',
    ],
    words: [
      { term: 'خُطَّة (khuṭṭa)', means: 'plan', say: 'KHUT-ta' },
      { term: 'مَشْرُوع (mashrūʿ)', means: 'project', say: 'mash-ROO' },
      { term: 'صَفْحَة (ṣafḥa)', means: 'page', say: 'SAF-ha' },
      { term: 'تَرْحِيب (tarḥīb)', means: 'welcome (the act)', say: 'tar-HEEB' },
      { term: 'صَدِيق (ṣadīq)', means: 'friend', say: 'sa-DEEQ' },
      { term: 'مُعَلِّم (muʿallim)', means: 'teacher (man)', say: 'mu-AL-lim' },
      { term: 'مُرَاجَعَة (murājaʿa)', means: 'review, checking', say: 'mu-raa-JA-a' },
      { term: 'مَكَان (makān)', means: 'place', say: 'ma-KAAN' },
    ],
    homework: {
      deed: 'Write a one-page plan for your Arabic welcome sheet',
      how: '1. Choose a real place for the sheet: your workplace, a club, your home or a friend’s shop. If it is not yours, ask permission.\n2. Write who will read it, and where it will stand.\n3. List twelve phrases from your lessons, grouped: greet, names, care, manners, close, plus one or two words for the place.\n4. Say each phrase aloud. Cross out any you cannot say or read yet.\n5. Write the name of your checker (a native speaker, a teacher or an exchange partner) and four dates: plan, build, check, finish.\n6. Add one line: what “done” means. Keep the page: it is the first part of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab101-14',
    title: 'Your project, step 2: build the sheet and record yourself',
    minutes: 13,
    goals: [
      'Lay out twelve phrases with large Arabic, a sound and a meaning',
      'Type Arabic so it reads right to left and compare it with your notes',
      'Record yourself saying the sheet in under a minute',
    ],
    steps: [
      {
        say: 'Today you build. The plan is done. Now it becomes a page, and a recording of your own voice.',
        board: {
          title: 'ARAB 101 · Build the sheet',
          lines: [
            'Today: build it and record it',
            'Layout: three columns, one row per phrase',
            'Arabic big, sound under it, meaning small',
            'Then a one-minute recording of you',
          ],
        },
      },
      {
        say: 'The layout is simple. Arabic large on the right, the sound in plain letters in the middle, the English meaning on the left. One row for each phrase.',
        board: {
          title: 'The sheet layout',
          lines: [
            'Right: the phrase in large Arabic',
            'Middle: how it sounds, in plain letters',
            'Left: what it means, in English',
            'Top: the place’s name and a welcome line',
            'Bottom: your name, the date, who checked it',
          ],
        },
      },
      { say: 'Size matters. Make the Arabic at least twice the English size: a visitor reads from a step away. Calligraphers size every letter from the alif.' },
      { say: 'Use a font with Arabic letters. Arial and Times New Roman have them on most computers, and Google Docs lists Arabic fonts. Test one line first.' },
      { say: 'Set the Arabic right to left. Word and Google Docs can set paragraph direction: find the right-to-left button, or search help for “right-to-left.”' },
      { phrase: { text: 'أَهْلًا وَسَهْلًا', say: 'ahlan wa-sahlan · AH-lan wa SAH-lan', means: 'Welcome!' } },
      { phrase: { text: 'عَفْوًا', say: 'ʿafwan · AF-wan', means: 'You’re welcome' } },
      { phrase: { text: 'مِنْ فَضْلِكَ', say: 'min faḍlika · min FAD-li-ka', means: 'Please (to a man)' } },
      { phrase: { text: 'لَحْظَة، مِنْ فَضْلِكَ', say: 'laḥẓa, min faḍlika · LAH-za, min FAD-li-ka', means: 'One moment, please' } },
      {
        say: 'Type each phrase from your lesson notes and compare it dot by dot. Copy from your notes, not from memory, so a slip cannot hide.',
        board: {
          title: 'Typing checks',
          lines: [
            'Type each phrase in reading order, letter by letter',
            'Compare with your lesson notes, dot by dot',
            'Add marks only where they remove doubt',
            'Print a test copy and read it aloud',
          ],
        },
      },
      { say: 'Add short-vowel marks only where they help: the -ka and -ki endings if you want a man’s and a woman’s version, and any word a reader might misread.' },
      { speak: { text: 'أَهْلًا وَسَهْلًا', say: 'ahlan wa-sahlan · AH-lan wa SAH-lan', means: 'Welcome!' } },
      { speak: { text: 'عَفْوًا', say: 'ʿafwan · AF-wan', means: 'You’re welcome' } },
      { speak: { text: 'مِنْ فَضْلِكِ', say: 'min faḍliki · min FAD-li-kee', means: 'Please (to a woman)' } },
      { say: 'Now the voice. A recording is part of the project. Say each phrase slowly, twice, then the whole sheet at a steady pace. Under a minute is plenty.' },
      {
        say: 'Record on your phone in a quiet room, a hand from your mouth. Listen back once for each item on your self-check list, and re-record only what is weak.',
        board: {
          title: 'The recording',
          lines: [
            'Quiet room; phone a hand from your mouth',
            'Each phrase slowly, then once at pace',
            'Listen once for each self-check item',
            'Re-record only the weak phrase',
            'Save with a clear name and date',
          ],
        },
      },
      { say: 'If a phrase will not fit its row, shorten the English, not the Arabic. The visitor’s language keeps its room.' },
      { say: 'Do not wait for perfect. A build is a first copy. The next lesson is where you improve it, and you will know exactly where to look.' },
      {
        lab: {
          title: 'Laying out the sheet with Yasmin',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has a draft of your sheet on her table and her pen ready.',
          steps: [
            { do: 'Show Yasmin your three-column draft', see: 'She nods, then puts a finger on the Arabic column. “كَبِير،” she says: big. Your Arabic is the same size as the English, and no visitor will read it from the door.' },
            {
              do: 'Ask what to change',
              ask: 'What does she ask you to change?',
              replies: ['Make the Arabic larger than the English', 'Make the English larger', 'Take out the sounds'],
              right: 0,
              why: 'The visitor’s language is the point, so it leads. The sounds help coworkers say the phrase, so they stay.',
            },
            {
              do: 'She finds a missing dot in a phrase you typed',
              ask: 'How would you have caught it yourself?',
              replies: ['Print it small', 'Read it left to right', 'Compare it with your notes, dot by dot'],
              right: 2,
              why: 'Checking against your notes catches slips your eyes skip when they read what they expect. Left to right is the wrong direction anyway.',
            },
            { do: 'Print a test copy and hold it at arm’s length', see: 'From a step away the Arabic is easy to read, and up close the sound and meaning are clear. A good sheet works at both distances.' },
            {
              do: 'Place your name, the date and the checker',
              ask: 'Where do they go?',
              replies: ['At the bottom, in small type', 'Nowhere', 'In the biggest letters at the top'],
              right: 0,
              why: 'They are for the next reader to know who made and checked it, so they go quietly at the bottom.',
            },
          ],
          record: 'Write the three changes you will make to your own draft after this lab.',
          after: 'That is how a sheet gets built: large, checked against notes, and tested at arm’s length.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Please” (to a man).', accept: ['من فضلك', 'مِنْ فَضْلِكَ', 'min fadlika', 'min fadlak', 'min faḍlika', 'men fadlak'], hint: 'min … then “your grace”' } },
      { translate: { ask: 'Write in Arabic or romanization: “You’re welcome.”', accept: ['عفوا', 'عَفْوًا', 'afwan', 'ʿafwan', '3afwan', 'afuan'], hint: 'starts with the throat ʿ' } },
      {
        listen: {
          text: 'أَهْلًا وَسَهْلًا',
          ask: 'What does the speaker mean?',
          replies: ['Goodbye', 'Thank you', 'Welcome'],
          right: 2,
          why: 'Ahlan wa-sahlan is “welcome,” the phrase that heads most welcome sheets.',
        },
      },
      {
        check: {
          ask: 'Why compare each typed phrase with your lesson notes, dot by dot?',
          replies: ['Your eyes read what you expect, so a missing dot hides unless you compare', 'It makes the sheet longer', 'It is only for the first phrase', 'Notes are never wrong, so it is optional'],
          right: 0,
          why: 'We see what we meant to type. A slow comparison against a trusted source catches dots, letters and endings.',
        },
      },
      {
        check: {
          ask: 'How large should the Arabic be compared with the English on the sheet?',
          replies: ['Smaller, to save space', 'About the same', 'At least twice as large', 'It does not matter'],
          right: 2,
          why: 'A reader stands a step away, and the visitor’s language should be seen first. The English is a small helper beside it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you make the sheet readable from a distance and correct up close?',
          look: ['large', 'dots', 'notes', 'aloud'],
          model: 'I make the Arabic large, type from my notes and compare dot by dot, then print a test copy and read it aloud.',
        },
      },
      { say: 'Bring the finished first copy to the next lesson. We will find what is wrong, and fix it.' },
    ],
    recap: [
      'Lay the sheet out in three columns: large Arabic on the right, the sound in the middle, the English on the left.',
      'Make the Arabic at least twice the English size, in a font with Arabic letters and set right to left.',
      'Type from your notes and compare dot by dot, then print a test copy and read it aloud.',
      'Record the sheet in under a minute and listen back against your self-check list.',
    ],
    words: [
      { term: 'عَمُود (ʿamūd)', means: 'column', say: 'a-MOOD' },
      { term: 'سَطْر (saṭr)', means: 'line (of writing)', say: 'SATR' },
      { term: 'خَطّ (khaṭṭ)', means: 'handwriting, script, line', say: 'KHATT' },
      { term: 'كَبِير (kabīr)', means: 'big', say: 'ka-BEER' },
      { term: 'صَغِير (ṣaghīr)', means: 'small', say: 'sa-GHEER' },
      { term: 'صَوْت (ṣawt)', means: 'voice, sound', say: 'SAWT' },
      { term: 'تَسْجِيل (tasjīl)', means: 'recording', say: 'tas-JEEL' },
      { term: 'نُسْخَة (nuskha)', means: 'copy, version', say: 'NUS-kha' },
    ],
    homework: {
      deed: 'Build the welcome sheet and record yourself saying it',
      how: '1. In a document or on paper, make three columns: English (left), sound (middle), Arabic (right).\n2. Write or type your twelve phrases, one row each, Arabic at least twice the size of the English.\n3. Compare every Arabic phrase with your lesson notes, dot by dot, and fix any slip.\n4. Add the place’s name and a welcome line at the top, and your name and the date at the bottom.\n5. Print a test copy and read it from arm’s length.\n6. Record yourself saying all twelve in under a minute. Save the sheet and the recording as version 1.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab101-15',
    title: 'Your project, step 3: check and improve it with a reader',
    minutes: 13,
    goals: [
      'Test your sheet with a real reader and listen for what they find',
      'Sort what you hear into dots, endings, sounds, layout and word choice',
      'Fix the sheet and keep a log of what changed',
    ],
    steps: [
      {
        say: 'You have a first copy and a recording. Today you let someone else find what you cannot, and you make version two.',
        board: {
          title: 'ARAB 101 · Check and improve',
          lines: [
            'Today: show it, listen, fix it',
            'A reader finds what you cannot see',
            'Log every change: what, why, who found it',
            'Version 2 is the one you show',
          ],
        },
      },
      { say: 'Everyone misses their own slips. Your eyes read what you meant, not what is on the page. That is why professionals always have a second pair of eyes.' },
      { say: 'Who reads it? Your named checker: a native speaker, an instructor or a heritage speaker. In an online exchange, keep your details private.' },
      {
        say: 'Ask well. Let them read first and do not explain. Then ask what is off, what is unclear, and what they would change.',
        board: {
          title: 'How to ask',
          lines: [
            'Say: “Could you read this aloud and tell me what is off?”',
            'Let them read first; do not explain',
            'Ask: what would you change, what is unclear?',
            'Write every comment down, even the ones you doubt',
            'Thank them and ask if you may send version 2',
          ],
        },
      },
      { say: 'Watch where they stumble. A pause is a clue even in silence. A line they read slowly may hide a missing dot, an ending or an odd word.' },
      { phrase: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ? · hal HAA-dha sa-HEEH', means: 'Is this correct?' } },
      { phrase: { text: 'شُكْرًا جَزِيلًا', say: 'shukran jazīlan · SHOOK-ran ja-ZEE-lan', means: 'Thank you very much' } },
      { phrase: { text: 'لَا بَأْس', say: 'lā ba’s · laa BA-s (a small catch before s)', means: 'No problem, it’s fine' } },
      { phrase: { text: 'مُمْتَاز', say: 'mumtāz · mum-TAAZ', means: 'Excellent' } },
      { speak: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ? · hal HAA-dha sa-HEEH', means: 'Is this correct?' } },
      { speak: { text: 'شُكْرًا جَزِيلًا', say: 'shukran jazīlan · SHOOK-ran ja-ZEE-lan', means: 'Thank you very much' } },
      { speak: { text: 'لَا بَأْس', say: 'lā ba’s · laa BA-s', means: 'No problem' } },
      {
        say: 'Sort every comment into one of five boxes: dot, ending, sound, layout or word choice. Each box has its own fix.',
        board: {
          title: 'Sort what you hear',
          lines: [
            'Dot or letter slip: fix it, and note it',
            'Ending: -ka / -ki, or an unmarked form',
            'Sound: practice the pair, re-record it',
            'Layout: size, order, gaps',
            'Word choice: ask what they would say',
          ],
        },
      },
      { say: 'Word choice needs care. Standard Arabic is shared, but local speech differs. “We say it differently here” is real information, not your mistake.' },
      {
        say: 'Do not fix everything at once. Fix what is wrong first, then what is unclear, then what is only taste. Note what you will learn next class.',
        board: {
          title: 'What to fix first',
          lines: [
            '1  Wrong: dots, endings, letters',
            '2  Unclear: layout, order, size',
            '3  Taste: word choices, style',
            '4  Later: what you will learn in ARAB 102',
          ],
        },
      },
      {
        say: 'Keep a change log: what changed, why, and who found it. It shows your process, and it is exactly what a teacher or manager likes to see.',
        board: {
          title: 'The change log',
          lines: [
            'Line 4 · ending -ka to -ki · found by Abu Karim',
            'Line 7 · missing dot in ج · found by me',
            'Version 1 to version 2, with the date',
            'One honest line for each change',
          ],
        },
      },
      { say: 'If no reader is free this week, play your recording back as a stranger would. It is second best, but it catches sounds, and your notes catch dots.' },
      { say: 'Save version 2 as a new file and keep version 1. Seeing the two side by side shows your own progress.' },
      {
        lab: {
          title: 'Abu Karim reads your sheet',
          at: 2,
          intro: 'Come to the spice stall. You hand Abu Karim version one of your sheet. Watch, and listen for what he finds.',
          steps: [
            { do: 'Hand him the sheet', see: 'He reads it aloud, slowly, finger moving right to left. At the fourth line he pauses and frowns, and says nothing yet.' },
            {
              do: 'Decide what to do while he pauses',
              ask: 'What do you do?',
              replies: ['Explain what you meant right away', 'Stay quiet and see what he says', 'Take the sheet back'],
              right: 1,
              why: 'Let the reader finish. The pause is a clue, and explaining first teaches you nothing about how the sheet reads to a stranger.',
            },
            {
              do: 'He says: “This line is for a woman, not a man.”',
              ask: 'Which box does it belong in?',
              replies: ['Layout', 'Sound', 'Ending'],
              right: 2,
              why: 'A -ka where a -ki belongs is an ending slip. You fix it and write it in the log.',
            },
            {
              do: 'He says: “Here we say that word a little differently.”',
              ask: 'How do you treat the comment?',
              replies: ['Ignore it; local words are mistakes', 'Change the whole sheet at once', 'Write it down; it is real information about local speech'],
              right: 2,
              why: 'Standard Arabic is shared, but people speak locally. You note it and decide with your checker whether to add the local word.',
            },
            { do: 'Add it to your change log', see: 'You write: line 4, ending, found by Abu Karim, fixed. He taps the page: “هَكَذَا يَعْمَلُ الصَّانِع.” That is how a craftsman works.' },
          ],
          record: 'Write the change-log line you would add for one fix: what, why, who found it.',
          after: 'A reader, a log and a fix. That is the loop every good piece of work goes through.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Is this correct?”', accept: ['هل هذا صحيح', 'هَلْ هَذَا صَحِيح', 'hal hadha sahih', 'hal hatha sahih', 'hal haza sahih', 'hal hadha saheeh', 'hal hadha sahiih'], hint: 'hal … then “this”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you very much.”', accept: ['شكرا جزيلا', 'شُكْرًا جَزِيلًا', 'shukran jazilan', 'shukran jaziilan', 'shukran jazeelan', 'shokran jazilan'], hint: 'shukran … then “very”' } },
      {
        listen: {
          text: 'لَا بَأْس',
          ask: 'What did the speaker mean?',
          replies: ['No entry', 'No thank you', 'No problem, it’s fine'],
          right: 2,
          why: 'Lā ba’s means “no harm” or “it’s fine,” the polite way to take a correction. “No thank you” is lā, shukran.',
        },
      },
      {
        check: {
          ask: 'A reader pauses on a line and says nothing. What is that pause worth?',
          replies: ['Nothing; they are only slow', 'A clue to a missing dot, an ending or an odd word', 'A sign to remove the line', 'Proof the sheet is perfect'],
          right: 1,
          why: 'A pause is data. Ask where it was, then look for a dot, an ending or a word that does not sit right.',
        },
      },
      {
        check: {
          ask: 'A reader says: “We say that word differently here.” What is the best response?',
          replies: ['Note it as information about local speech and decide with your checker', 'Tell them they are wrong', 'Delete the word at once', 'Ignore it'],
          right: 0,
          why: 'It is real information. Standard Arabic is shared, but local speech differs, and the right word depends on who will read the sheet.',
        },
      },
      {
        check: {
          ask: 'What belongs in a change log?',
          replies: ['Only the date', 'Only your name', 'Nothing; it is clutter', 'What changed, why, and who found it'],
          right: 3,
          why: 'The log shows your process: it lets you see your progress and lets a teacher or manager see how you handle feedback.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write what you will ask your checker, and the first three questions you want answered about your sheet.',
          example: 'Could you read it aloud? Which line did you pause on? Is there a word you would say differently?',
        },
      },
      { say: 'Next, the last lesson: finishing the sheet, putting it to use, and describing it honestly to the world.' },
    ],
    recap: [
      'Everyone misses their own slips, so ask a real reader to read your sheet aloud and say what is off.',
      'Let them read first, watch where they pause, and sort each comment into dot, ending, sound, layout or word choice.',
      '“We say it differently here” is information about local speech, not a mistake of yours.',
      'Keep a change log of what changed, why and who found it, and save version 2 as a new file.',
    ],
    words: [
      { term: 'خَطَأ (khaṭaʾ)', means: 'mistake', say: 'KHA-ta' },
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct, right', say: 'sa-HEEH' },
      { term: 'تَصْحِيح (taṣḥīḥ)', means: 'correction', say: 'tas-HEEH' },
      { term: 'نَصِيحَة (naṣīḥa)', means: 'advice', say: 'na-SEE-ha' },
      { term: 'مُمْتَاز (mumtāz)', means: 'excellent', say: 'mum-TAAZ' },
      { term: 'لَا بَأْس (lā ba’s)', means: 'no problem, it’s fine', say: 'laa BA-s' },
      { term: 'شُكْرًا جَزِيلًا (shukran jazīlan)', means: 'thank you very much', say: 'SHOOK-ran ja-ZEE-lan' },
      { term: 'هَلْ هَذَا صَحِيح؟ (hal hādhā ṣaḥīḥ)', means: 'is this correct?', say: 'hal HAA-dha sa-HEEH' },
    ],
    homework: {
      deed: 'Check the sheet with a real reader and make version 2',
      how: '1. Choose your checker: a native speaker you know, an Arabic instructor, a classmate or a language-exchange partner. For anyone you meet online, keep your address and phone number private and keep the chat in the app.\n2. Ask them to read your sheet aloud and play your recording. Do not explain first. Write down every comment.\n3. Sort each comment: dot, ending, sound, layout or word choice.\n4. Fix the sheet and re-record any weak phrase. Save it as version 2.\n5. Write a change log with at least three lines: what changed, why, who found it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab101-16',
    title: 'Your project, step 4: finish it, show it, name it honestly',
    minutes: 13,
    goals: [
      'Put the finished sheet where people can use it',
      'Describe the project and your level honestly on a résumé and in an interview',
      'Choose one habit and one class to learn next',
    ],
    steps: [
      {
        say: 'Last step. You have version two. Today you finish it, put it where people use it, and learn to talk about it honestly.',
        board: {
          title: 'ARAB 101 · Finish and show',
          lines: [
            'Today: finish, share, name it, plan next',
            'Finish = printed or posted, recorded, saved',
            'Show = a portfolio page and a résumé line',
            'Next = one habit and one class',
          ],
        },
      },
      { say: 'Finished means finished. The sheet is printed or posted, the recording saved with a clear name, and a copy kept in a folder. Anything less is a draft.' },
      { say: 'Put it where it will be used: by the door, at the counter, on the fridge for guests, on a club noticeboard. Ask permission if the place is not yours.' },
      {
        say: 'On a résumé, say exactly what you can do. Name your level honestly, then name the project. Never write “fluent” for a beginner’s year.',
        board: {
          title: 'The résumé line',
          lines: [
            'Skills: Arabic (beginner): alphabet, greetings, names',
            'Project: bilingual Arabic welcome sheet for [place]',
            'Planned, built, checked by a native speaker, revised',
            'Do not write “fluent” or “conversational”',
          ],
        },
      },
      { say: 'Beginner has a standard name. Schools often call it A1 on the European scale, and Novice on the American one. Naming your level honestly earns trust.' },
      { phrase: { text: 'السَّلَامُ عَلَيْكُمْ، اِسْمِي سَام', say: 'as-salāmu ʿalaykum, ismī Sām · as-sa-LAA-moo a-LAY-koom, IS-mee SAAM', means: 'Peace be upon you, my name is Sam' } },
      { phrase: { text: 'فُرْصَة سَعِيدَة', say: 'furṣa saʿīda · FOOR-sa sa-EE-da', means: 'Pleased to meet you' } },
      { phrase: { text: 'أَنَا أَتَعَلَّمُ العَرَبِيَّة', say: 'anā ataʿallamu l-ʿarabiyya · a-NAA a-ta-AL-la-mul a-ra-BEE-ya', means: 'I am learning Arabic' } },
      { phrase: { text: 'شُكْرًا جَزِيلًا', say: 'shukran jazīlan · SHOOK-ran ja-ZEE-lan', means: 'Thank you very much' } },
      { speak: { text: 'فُرْصَة سَعِيدَة', say: 'furṣa saʿīda · FOOR-sa sa-EE-da', means: 'Pleased to meet you' } },
      { speak: { text: 'اِسْمِي سَام، وَأَنْتَ؟', say: 'ismī Sām, wa-anta? · IS-mee SAAM, wa-AN-ta', means: 'My name is Sam, and you?' } },
      { speak: { text: 'أَنَا أَتَعَلَّمُ العَرَبِيَّة', say: 'anā ataʿallamu l-ʿarabiyya · a-NAA a-ta-AL-la-mul a-ra-BEE-ya', means: 'I am learning Arabic' } },
      {
        say: 'In an interview, tell it in four beats: the situation, the task, what you did, and the result. Thirty seconds, then stop and let them ask.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: the place and who it serves',
            'Task: twelve phrases, one page, a named checker',
            'Action: planned, built, recorded, checked, revised',
            'Result: posted at [place]; what changed',
            'Next: what you are learning now',
          ],
        },
      },
      { say: 'Mention the check. “My checker found two ending slips and I fixed them” beats “it was perfect.” Employers trust people who find their own errors.' },
      {
        say: 'A portfolio page is one screen: the sheet, three sentences, and the recording if you are comfortable. Keep your contact details private.',
        board: {
          title: 'The portfolio page',
          lines: [
            'A photo or PDF of the sheet',
            'Your recording, only if you are comfortable',
            'Three sentences: place, goal, what you learned',
            'The change log in short: two or three fixes',
            'Your name, the date and your level: beginner',
          ],
        },
      },
      { say: 'One honest caveat. Standard Arabic is written and heard in school and news. At home people speak local dialects, so ask locals about their words.' },
      { say: 'What next? ARAB 102 teaches how letters join, short-vowel marks and first sentences. Ten minutes a day beats an hour a week: speak, record, review.' },
      { say: 'Keep the project alive. Add one phrase a week to your sheet and change the date. A living sheet shows that you are still learning.' },
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table. Today it is an interview desk, and the interviewer has your résumé in her hand.',
          steps: [
            { do: 'Hear her first question', see: 'She reads your skills line, then looks up. “Tell me about this Arabic project.” A clock behind her says you have about thirty seconds.' },
            {
              do: 'Open your answer',
              ask: 'How do you open?',
              replies: ['The place, the goal and who it serves, in one sentence', 'Every phrase on the sheet, in order', 'I speak fluent Arabic'],
              right: 0,
              why: 'Start with the situation: where, for whom, and why. The details can come when she asks.',
            },
            {
              do: 'She asks: “Are you fluent?”',
              ask: 'What do you say?',
              replies: ['“Yes, nearly.”', '“I’d rather not say.”', '“I’m a beginner. I know the alphabet and greetings, and I built this sheet.”'],
              right: 2,
              why: 'A plain, specific answer earns trust. Overclaiming is found out in a minute, and then nothing else you said counts.',
            },
            {
              do: 'She asks what went wrong',
              ask: 'Which answer is best?',
              replies: ['“Nothing went wrong.”', '“Two ending slips: my checker caught them, and I logged and fixed them.”', '“It was someone else’s fault.”'],
              right: 1,
              why: 'Naming the real slips and how you fixed them shows you check your work and take feedback well.',
            },
            { do: 'She thanks you', see: 'She says “شُكْرًا,” and you answer “عَفْوًا, مَعَ السَّلَامَة.” She laughs: the interview ends warmly, in two languages.' },
          ],
          record: 'Write your own 30-second story in four beats: situation, task, action, result.',
          after: 'Plain, specific and honest. That is what a good interview answer sounds like in any language.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Pleased to meet you.”', accept: ['فرصة سعيدة', 'فُرْصَة سَعِيدَة', 'fursa saida', 'furṣa saʿīda', 'fursa sa3ida', 'forsa saeeda', 'fursa saeeda'], hint: 'furṣa … then “happy”' } },
      { translate: { ask: 'Write in Arabic or romanization: “My name is Sam, and you?”', accept: ['اسمي سام وأنت', 'اِسْمِي سَام، وَأَنْتَ؟', 'ismi sam wa anta', 'ismee saam wa-anta', 'ismi saam wa anti', 'ismi sam wa-anta'], hint: 'ismī … then “and you?”' } },
      {
        listen: {
          text: 'فُرْصَة سَعِيدَة',
          ask: 'What did the speaker say?',
          replies: ['Goodbye', 'Thank you very much', 'Pleased to meet you'],
          right: 2,
          why: 'Furṣa saʿīda is “a happy opportunity,” the usual way to say you are pleased to meet someone.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for a student after this class?',
          replies: ['Fluent in Arabic', 'Beginning Modern Standard Arabic: alphabet, greetings; made a bilingual welcome sheet', 'Certified Arabic interpreter', 'Conversational Arabic'],
          right: 1,
          why: 'It says exactly what you can do and names a real project. “Fluent,” “conversational” and “certified” overclaim a beginner’s year.',
        },
      },
      {
        check: {
          ask: 'In an interview, why mention the errors your checker found?',
          replies: ['It shows you can find and fix errors and be honest about them', 'It shows the sheet is bad', 'It fills the time', 'You should never mention them'],
          right: 0,
          why: 'Employers trust people who catch and fix their own mistakes. A perfect-sounding story invites doubt.',
        },
      },
      {
        check: {
          ask: 'What is the best study habit after this unit?',
          replies: ['Wait until ARAB 102 and do nothing', 'Memorize forty phrases on Sunday', 'Ten minutes a day: speak, record, review', 'Stop and come back next year'],
          right: 2,
          why: 'Short daily practice beats long rare sessions. Speaking, recording and reviewing uses the same loop you used for the project.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how would you describe your project and your level in an interview?',
          look: ['place', 'checked', 'beginner', 'native'],
          model: 'I made a bilingual Arabic welcome sheet for a real place, checked it with a native speaker and fixed what they found. I am a beginner.',
        },
      },
      { say: 'You started this class not knowing the alphabet. Now you have a real project, and a real record of it. Congratulations. Keep going.' },
    ],
    recap: [
      'Finish means finished: printed or posted, recording saved, a copy kept.',
      'Say your level honestly: “beginning Modern Standard Arabic,” A1 or Novice, and never “fluent.”',
      'Tell the project in four beats, mention what your checker found and how you fixed it.',
      'Practice ten minutes a day, add one phrase a week, and take ARAB 102 next.',
    ],
    words: [
      { term: 'سِيرَة ذَاتِيَّة (sīra dhātiyya)', means: 'résumé, CV', say: 'SEE-ra dhaa-TEE-ya' },
      { term: 'مُبْتَدِئ (mubtadiʾ)', means: 'beginner', say: 'mub-TA-di' },
      { term: 'مُقَابَلَة (muqābala)', means: 'interview, meeting', say: 'mu-QAA-ba-la' },
      { term: 'نَتِيجَة (natīja)', means: 'result', say: 'na-TEE-ja' },
      { term: 'إِنْجَاز (injāz)', means: 'achievement', say: 'in-JAAZ' },
      { term: 'تَقَدُّم (taqaddum)', means: 'progress', say: 'ta-QAD-dum' },
      { term: 'فُرْصَة سَعِيدَة (furṣa saʿīda)', means: 'pleased to meet you', say: 'FOOR-sa sa-EE-da' },
      { term: 'شُكْرًا جَزِيلًا (shukran jazīlan)', means: 'thank you very much', say: 'SHOOK-ran ja-ZEE-lan' },
    ],
    homework: {
      deed: 'Finish the sheet, put it to use, and write your résumé line and story',
      how: '1. Print version 2, or post it where it will be used (ask permission if the place is not yours). Save the recording with a clear name.\n2. Write your résumé line: your level honestly (beginner) and the project in one line.\n3. Write your 30-second story in four beats: situation, task, action, result. Include one thing your checker found.\n4. Make a one-screen portfolio page with a photo or PDF of the sheet and three sentences. Leave out your contact details.\n5. Tell one person about it out loud. Then write the first thing you will study in ARAB 102.',
      link: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages',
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
  {
    ask: 'A friend reads the word on a map’s compass as عرب, “Arabs.” The word actually has a dot above its first letter. What is it?',
    replies: ['غرب, “west”', 'جبل, “mountain”', 'حبل, “rope”', 'عرب, “Arabs”'],
    right: 0,
    why: 'A dot above ع makes غ, so the word is gharb, “west.” Dots change letters, and letters change words.',
  },
  {
    ask: 'You say صَيْف, “summer,” with a plain light s. What word will a listener most likely hear?',
    replies: ['Mud', 'Sword', 'Heart', 'Dog'],
    right: 1,
    why: 'A light s makes sayf, “sword.” The heavy ṣ, with the tongue pulled back and a darker vowel, makes ṣayf, “summer.”',
  },
  {
    ask: 'You see مكتبة on a door, with no vowel marks. What is the best way to read it?',
    replies: ['Left to right, guessing the vowels', 'Skip any word with no marks', 'Read from the right, mark the long vowels, and fit a word that suits the place', 'Wait for a translation'],
    right: 2,
    why: 'Real readers match consonants and long vowels to words they know, using the place. Here the ending ة and a door say “library.”',
  },
  {
    ask: 'What does the ة at the end of مكتبة tell you?',
    replies: ['It is a plain h sound', 'The word is a plural', 'The word begins with a vowel', 'The word ends in an “-a” sound'],
    right: 3,
    why: 'ة, with its two dots, is said “-a”: maktaba. It stands at the end of a word and nothing joins after it.',
  },
  {
    ask: 'Which is the strongest way to check your Arabic sounds when no teacher is there?',
    replies: ['Say them once, quietly', 'Count the letters', 'Record yourself, wait, and compare with a native recording', 'Write the sounds down in English'],
    right: 2,
    why: 'A recording lets you hear yourself as a stranger would, and a native recording gives you a standard to compare against.',
  },
  {
    ask: 'A visitor at your desk begins describing a medical problem in Arabic you cannot follow. What is the right step?',
    replies: ['Guess and fill in the form', 'Ask his child to translate', 'Tell him to come back another day', 'Say لحظة, “one moment,” and call a qualified interpreter'],
    right: 3,
    why: 'Medical details need a qualified interpreter. Guessing or putting a child in the middle risks harm, and a calm “one moment” buys time.',
  },
  {
    ask: 'A student’s ID spells his name “Mohamed,” but he writes “Muhammad.” What goes on an official form?',
    replies: ['The ID spelling, with the spelling he prefers noted', 'The spelling you think is most correct', 'Muhammad, because it is more common', 'Leave the line blank'],
    right: 0,
    why: 'Official records follow the ID, and his preferred spelling goes in notes. Both are respected, and neither is “corrected.”',
  },
  {
    ask: 'You must send a short Arabic message about a change in someone’s medication. What is the right approach?',
    replies: ['Send the app’s translation as it is', 'Have a qualified translator produce or check it', 'Write it yourself from what you learned', 'Send a shorter version and skip the check'],
    right: 1,
    why: 'A beginner’s Arabic and a translation app are not enough for safety messages. A qualified translator is the standard.',
  },
  {
    ask: 'Your welcome sheet is built. What is the best next step before you put it up?',
    replies: ['Print twenty copies right away', 'Add fifty more phrases', 'Show it to an Arabic speaker or instructor and fix what they find', 'Remove the English so it looks authentic'],
    right: 2,
    why: 'Everyone misses their own slips. A real reader finds dots, endings and word choices you cannot see, and you log and fix them.',
  },
  {
    ask: 'Which résumé line is honest for a student at the end of this class?',
    replies: ['Fluent in Arabic', 'Beginning Modern Standard Arabic: alphabet, greetings; made a bilingual welcome sheet', 'Certified Arabic interpreter', 'Conversational Arabic'],
    right: 1,
    why: 'It states exactly what you can do and names a real project. “Fluent,” “conversational” and “certified” would overclaim.',
  },
];
