// ARAB 302 — Arabic Conversation & Culture. Professor Idris Zaytoun, the Majlis Room in the
// Jasmine Court. The eighth and last Arabic class: how Arabic is SPOKEN, set beside the Arabic
// of ARAB 101–301. (1) فصحى and عامية — what each is for, the big dialect families (Egyptian,
// Levantine, Gulf, Maghrebi), "How are you?" and "I want" in each, one letter sounding three
// ways (ق: q / ʾ / g; ج: j / g), and how a dialect is written (by ear in Arabic letters, or in
// Arabizi, with 3 and 7); (2) courtesy in call-and-answer pairs — السلام عليكم / وعليكم السلام,
// صباح الخير / صباح النور, شكرا / عفوا, the reply الحمد لله, مبروك / الله يبارك فيك, إن شاء الله
// against ما شاء الله, تفضل and تشرفنا / الشرف لنا; (3) names and titles — يا + a title with no
// ال, first name after the title, حضرتك, the أبو / أم names, ابن / بنت, names that are words;
// (4) the art of hosting — Arabic coffee, the offer and the generous refusal, praising the cook,
// welcome and farewell. Formal text is voweled and said in the pausal form, as in ARAB 101–202
// (the short case endings at the ends of words are left off). The dialect words are written the
// way people write them, with no marks, and their romanization is by ear: it is how the word is
// said, not a standard spelling (there is none), so a translate step takes the usual spellings.
// Customs are told as "common", never as a rule for every place. Romanization: ā ī ū long
// vowels, ḥ ṣ ḍ ṭ ẓ the throat and heavy letters, ʿ the ʿayn, ʾ the hamza. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// What a learner may type in a translate step. The room's romanization is not one spelling
// (ʿ may be typed ʿ, 3, a or left out; a long vowel as one letter or two), so each answer is
// written once and spelled out here. In a template {a|b} gives a choice. Spaces, hyphens and
// apostrophes do not count in a romanized answer (answercheck.js), so they are not spelled out.
const SWAPS = { 'ʿ': ['ʿ', '3', 'a', ''], 'ʾ': ['ʾ', ''], 'ā': ['a', 'aa'], 'ī': ['i', 'ee', 'ii'], 'ū': ['u', 'oo', 'uu'] };
const choices = (t) => {
  const m = /\{([^{}]*)\}/.exec(t);
  return m ? m[1].split('|').flatMap((c) => choices(t.slice(0, m.index) + c + t.slice(m.index + m[0].length))) : [t];
};
const letters = (cs) => (cs.length === 0 ? [''] : (SWAPS[cs[0]] ?? [cs[0]]).flatMap((x) => letters(cs.slice(1)).map((r) => x + r)));
const roman = (...templates) => [...new Set(templates.flatMap(choices).flatMap((t) => letters([...t])))];
// the Arabic as a keyboard may give it: ة typed as ه, a hamzated alif typed bare, ى typed as ي
const LOOSE = [[/ة/g, 'ه'], [/[أإآ]/g, 'ا'], [/ى/g, 'ي']];
const arabic = (...texts) => [...new Set(texts.flatMap((t) => LOOSE.reduce((all, [from, to]) => all.flatMap((x) => [x, x.replace(from, to)]), [t])))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab302-1',
    title: 'One written Arabic, many spoken ones: فصحى and عامية',
    minutes: 14,
    goals: [
      'Tell formal Arabic (فصحى) from dialect (عامية) and say when each is used',
      'Recognize “How are you?” and “I want” in Egyptian, Levantine and Gulf speech',
      'Know that one letter can sound different in each dialect, and read a text message',
    ],
    steps: [
      {
        say: 'Welcome to ARAB 302. For seven classes you have learned one Arabic, the one in books and on the news. Today you meet all the others.',
        board: {
          title: 'ARAB 302 · One written, many spoken',
          lines: [
            'فصحى   fuṣḥā — formal Arabic, the same everywhere',
            'عامية   ʿāmmiyya — dialect, different in every region',
            'Written: fuṣḥā.   Spoken at home: a dialect',
            'Today: how the two fit together',
          ],
        },
      },
      { say: 'Fuṣḥā means “the most eloquent.” It is the Arabic of news, books, speeches and signs in over twenty countries. Nobody grows up speaking it at home.' },
      {
        say: 'People live in a dialect. Fuṣḥā is for the page and the podium. The dialect is for the kitchen and the street.',
        board: {
          title: 'Where each one lives',
          lines: [
            'Fuṣḥā: news, books, speeches, forms, signs',
            'Fuṣḥā: lectures, sermons, formal letters',
            'Dialect: home, shops, taxis, friends',
            'Dialect: TV series, songs, text messages',
            'Mixing is normal: formal words inside a dialect',
          ],
        },
      },
      {
        say: 'The dialects fall into big families, and each has its own sound.',
        board: {
          title: 'The big families',
          lines: [
            'Egyptian (مصري) — Cairo and Egypt',
            'Levantine (شامي) — Syria, Lebanon, Jordan, Palestine',
            'Gulf (خليجي) — Kuwait, Qatar, the UAE, Bahrain and nearby',
            'Maghrebi (مغاربي) — Morocco, Algeria, Tunisia, Libya',
            'And more: Iraqi, Saudi, Sudanese, Yemeni',
          ],
        },
      },
      { say: 'Far-apart dialects can be hard to follow. Egyptian is the one most people understand, thanks to decades of film and television.' },
      {
        say: 'Watch “How are you?” change as you travel.',
        board: {
          title: 'How are you?',
          lines: [
            'كيف حالك؟   kayfa ḥāluk — formal',
            'ازيك؟   izzayyak — Egyptian',
            'كيفك؟   kīfak — Levantine',
            'شلونك؟   shlōnak — Gulf and Iraqi',
            'لاباس؟   lā bās — Moroccan',
          ],
        },
      },
      { phrase: { text: 'كَيْفَ حَالُك؟', say: 'kayfa ḥāluk · KAY-fa HAA-luk', means: 'How are you? (formal)' } },
      { phrase: { text: 'ازيك؟', say: 'izzayyak · iz-ZAY-yak', means: 'How are you? (Egyptian, to a man)' } },
      { phrase: { text: 'كيفك؟', say: 'kīfak · KEE-fak', means: 'How are you? (Levantine, to a man)' } },
      { phrase: { text: 'شلونك؟', say: 'shlōnak · SHLOH-nak', means: 'How are you? (Gulf and Iraqi, to a man)' } },
      { say: 'The reply travels everywhere: الحمد لله, “thank God,” or تمام, “fine.” To a woman, كيفك is said kīfik. The spelling stays the same.' },
      {
        check: {
          ask: 'A friend from Cairo asks you ازيك؟ What kind of Arabic is that?',
          replies: ['Formal Arabic, fuṣḥā', 'Egyptian dialect', 'Moroccan dialect'],
          right: 1,
          why: 'ازيك, izzayyak, is Egyptian. Formal Arabic would be كيف حالك, and a Moroccan would say لاباس.',
        },
      },
      {
        say: 'Another everyday word: “I want.” Formal Arabic says أريد. Every dialect has its own word.',
        board: {
          title: 'I want',
          lines: [
            'أريد   urīd — formal',
            'عايز / عايزة   ʿāyiz / ʿāyza — Egyptian (man / woman)',
            'بدّي   biddī — Levantine',
            'أبغى / أبي   abghā / abī — Gulf',
            'بغيت   bghīt — Moroccan',
          ],
        },
      },
      { phrase: { text: 'عايز قهوة', say: 'ʿāyiz ʾahwa · ʿAA-yiz ʾAH-wa', means: 'I want coffee (Egyptian, a man)' } },
      { phrase: { text: 'بدّي قهوة', say: 'biddī ʾahwe · BID-dee ʾAH-we', means: 'I want coffee (Levantine)' } },
      { phrase: { text: 'أبغى قهوة', say: 'abghā gahwa · AB-ghaa GAH-wa', means: 'I want coffee (Gulf)' } },
      {
        say: 'Did you notice? The coffee changed. One letter, ق, is said three ways, and the spelling stays the same.',
        board: {
          title: 'One letter, three sounds',
          lines: [
            'قهوة   formal: qahwa   (a deep q)',
            'قهوة   Cairo: ʾahwa · Beirut: ʾahwe   (a catch in the throat)',
            'قهوة   the Gulf: gahwa   (a hard g)',
            'ج   formal: j · Cairo: g — جميل jamīl / gamīl',
            'The spelling stays. Only the sound travels.',
          ],
        },
      },
      { say: 'How do you write a dialect? Many people spell it as it sounds: ازيك for izzayyak. Others type Latin letters with numbers: 3 for ع, 7 for ح.' },
      { say: 'Read “3arabi”: the 3 is ع, so it is ʿarabī, “Arabic.” And “mar7aba” is marḥaba. This style of texting is called Arabizi, and it is everywhere.' },
      { say: 'What should you speak? Keep fuṣḥā for reading, writing and formal greetings. To chat, pick a dialect. Egyptian and Levantine are common first choices.' },
      {
        check: {
          ask: 'You hear a man say بدّي قهوة. Where is he most likely from?',
          replies: ['Egypt', 'Morocco', 'The Levant, such as Syria or Lebanon'],
          right: 2,
          why: 'بدّي, biddī, is the Levantine “I want.” An Egyptian would say عايز, a Moroccan بغيت, and a speaker from the Gulf أبغى.',
        },
      },
      {
        check: {
          ask: 'A Cairo speaker says ahwa and a Gulf speaker says gahwa, for the same written قهوة. What does that show?',
          replies: ['One of them spells it wrong', 'The letter ق is pronounced differently in each dialect', 'They are different words'],
          right: 1,
          why: 'The spelling is shared, and the sound of ق is not: q in formal Arabic, a catch in the throat in Cairo, a g in the Gulf.',
        },
      },
      {
        lab: {
          title: 'The map of dialects',
          at: 0,
          intro: 'Come to the demonstration table. The map of dialects stands here, with four recordings. Listen, and put each voice on the map.',
          steps: [
            { do: 'Press the first recording', see: 'A calm voice, like the evening news, says: كيف حالك؟ “That is fuṣḥā,” I say. “Rabat, Cairo and Riyadh would all understand it.”' },
            {
              do: 'Press the second recording',
              ask: 'A voice says: ازيك؟ عامل إيه؟ Where is she from?',
              replies: ['Egypt', 'Morocco', 'The Gulf'],
              right: 0,
              why: 'ازيك and عامل إيه are both Egyptian ways to ask “How are you?”',
            },
            {
              do: 'Press the third recording',
              ask: 'A voice says: شلونك؟ شخبارك؟ Where is he from?',
              replies: ['Egypt', 'The Levant', 'The Gulf or Iraq'],
              right: 2,
              why: 'شلونك, “how are you,” and شخبارك, “what is your news,” are Gulf and Iraqi.',
            },
            {
              do: 'Press the fourth recording',
              ask: 'A voice says: كيفك؟ شو بدك؟ Where is she from?',
              replies: ['Egypt', 'The Levant', 'The Gulf'],
              right: 1,
              why: 'كيفك, “how are you,” and شو بدك, “what do you want,” are Levantine: شو is “what,” and بدك is “you want.”',
            },
            { do: 'Answer them all in fuṣḥā', see: 'You say: مرحبا، كيف حالكم؟ Four voices answer at once, in four dialects, and everyone understands you. “That,” I say, “is why we learn fuṣḥā.”' },
          ],
          record: 'Which dialect will you meet first in your own life? Write why, and one phrase you want to learn in it.',
          after: 'You can already tell four voices apart. That is how an ear for dialect begins.',
        },
      },
      { speak: { text: 'كَيْفَ حَالُك؟', say: 'kayfa ḥāluk · KAY-fa HAA-luk', means: 'How are you? (formal)' } },
      { speak: { text: 'بدّي قهوة', say: 'biddī ʾahwe · BID-dee ʾAH-we', means: 'I want coffee (Levantine)' } },
      { speak: { text: 'أبغى قهوة', say: 'abghā gahwa · AB-ghaa GAH-wa', means: 'I want coffee (Gulf)' } },
      { translate: { ask: 'Write in Arabic or romanization: “How are you?” in formal Arabic.', accept: [...arabic('كيف حالك', 'كيف حالكم', 'كيف الحال'), ...roman('k{ay|ai}fa ḥāl{uk|ak|ik}', 'k{ay|ai}fa ḥāl{uka|aka|ika}', 'k{ay|ai}fa ḥālukum', 'k{ay|ai}fa {a|}l-ḥāl')], hint: 'kayfa + your state (ḥāl) + you' } },
      { translate: { ask: 'Write in Arabic or romanization: “I want coffee,” Egyptian, a man speaking.', accept: [...arabic('عايز قهوة', 'عاوز قهوة', 'عايز أهوة', 'عاوز أهوة', 'أنا عايز قهوة', 'أنا عاوز قهوة', 'أنا عايز أهوة', 'أنا عاوز أهوة'), ...roman('{anā |}ʿāy{i|e}z {q|ʾ|g}ahwa', '{anā |}ʿāw{i|e}z {q|ʾ|g}ahwa')], hint: 'the Egyptian “want” for a man, then coffee' } },
      {
        listen: {
          text: 'بِدِّي قَهْوَة',
          ask: 'You hear this in a café. Where might the speaker be from?',
          replies: ['The Levant', 'Egypt', 'Morocco'],
          right: 0,
          why: 'بدّي is the Levantine “I want.” Formal Arabic would be أريد.',
        },
      },
      {
        listen: {
          text: 'عَايِز قَهْوَة',
          ask: 'What does the speaker want?',
          replies: ['The bill', 'A taxi', 'Coffee'],
          right: 2,
          why: 'عايز is the Egyptian “I want,” and قهوة is coffee.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between fuṣḥā and a dialect, and when would you use each?',
          look: ['formal', 'written', 'news', 'home', 'dialect'],
          model: 'Fuṣḥā is the formal Arabic of news, books and speeches, written the same everywhere. A dialect is what people speak at home and on the street, and it differs by region. I read and write fuṣḥā, and speak a dialect.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the little courtesy formulas that every dialect shares, and the answers that go with them. Good work today.' },
    ],
    recap: [
      'Fuṣḥā is formal Arabic: news, books, speeches, signs. A dialect, عامية, is what people speak at home, and it differs by region.',
      '“How are you?” is كيف حالك in fuṣḥā, ازيك in Egyptian, كيفك in Levantine, شلونك in the Gulf and Iraq.',
      '“I want” is أريد in fuṣḥā, عايز in Egyptian, بدّي in Levantine, أبغى in the Gulf, and بغيت in Moroccan.',
      'The letter ق is q, ʾ or g depending on the dialect. Dialect texts are written by ear, or in Arabizi, with 3 for ع and 7 for ح.',
    ],
    words: [
      { term: 'فُصْحَى (fuṣḥā)', means: 'formal Arabic', say: 'FUS-haa' },
      { term: 'عَامِّيَّة (ʿāmmiyya)', means: 'dialect, spoken Arabic', say: 'ʿaam-MEE-ya' },
      { term: 'لَهْجَة (lahja)', means: 'dialect, accent', say: 'LAH-ja' },
      { term: 'كَيْفَ حَالُك (kayfa ḥāluk)', means: 'how are you? (formal)', say: 'KAY-fa HAA-luk' },
      { term: 'ازيك (izzayyak)', means: 'how are you? (Egyptian)', say: 'iz-ZAY-yak' },
      { term: 'كيفك (kīfak)', means: 'how are you? (Levantine)', say: 'KEE-fak' },
      { term: 'شلونك (shlōnak)', means: 'how are you? (Gulf, Iraqi)', say: 'SHLOH-nak' },
      { term: 'عايز (ʿāyiz)', means: 'I want (Egyptian, a man)', say: 'ʿAA-yiz' },
      { term: 'بدّي (biddī)', means: 'I want (Levantine)', say: 'BID-dee' },
      { term: 'أبغى (abghā)', means: 'I want (Gulf)', say: 'AB-ghaa' },
      { term: 'بغيت (bghīt)', means: 'I want (Moroccan)', say: 'bgheet' },
      { term: 'تمام (tamām)', means: 'fine, OK', say: 'ta-MAAM' },
    ],
    homework: {
      deed: 'Compare a news bulletin with a show in dialect',
      how: 'Watch ten minutes of an Arabic news bulletin, then ten minutes of an Egyptian or Levantine series, or a song in a dialect. Write down five words or phrases that differ, and what each one means.',
      link: 'https://www.bbc.com/arabic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab302-2',
    title: 'Courtesy in pairs: تفضّل, إن شاء الله, الحمد لله, مبروك',
    minutes: 14,
    goals: [
      'Answer the common courtesy formulas with the reply that matches',
      'Use إن شاء الله and ما شاء الله as people really use them',
      'Offer, congratulate, thank and welcome, each with its pair',
    ],
    steps: [
      {
        say: 'Arabic courtesy runs on pairs. One person says a formula, and the other answers with the one that fits. Skip the answer and it feels unfinished.',
        board: {
          title: 'ARAB 302 · Courtesy in pairs',
          lines: [
            'السلام عليكم   ←   وعليكم السلام',
            'صباح الخير   ←   صباح النور',
            'شكرا   ←   عفوا',
            'مبروك   ←   الله يبارك فيك',
            'The call and its answer travel together',
          ],
        },
      },
      { say: 'Begin with your first day’s greeting. السلام عليكم, “peace be upon you.” The answer is وعليكم السلام, “and upon you, peace.” It flips the order.' },
      { phrase: { text: 'السَّلَامُ عَلَيْكُم', say: 'as-salāmu ʿalaykum · as-sa-LAA-mu ʿa-LAY-kum', means: 'Peace be upon you (the greeting)' } },
      { phrase: { text: 'وَعَلَيْكُم السَّلَام', say: 'wa ʿalaykum as-salām · wa ʿa-LAY-kum as-sa-LAAM', means: 'And upon you, peace (the answer)' } },
      { say: 'The custom is to answer with the same, or something warmer. So you will often hear وعليكم السلام ورحمة الله, “and God’s mercy,” as a fuller answer.' },
      {
        say: 'Times of day come in pairs too, and the answer plays on the same word.',
        board: {
          title: 'Morning and evening',
          lines: [
            'صباح الخير   ṣabāḥ al-khayr — good morning',
            'صباح النور   ṣabāḥ an-nūr — morning of light',
            'مساء الخير   masāʾ al-khayr — good evening',
            'مساء النور   masāʾ an-nūr — evening of light',
            'The answer swaps khayr (good) for nūr (light)',
          ],
        },
      },
      { phrase: { text: 'صَبَاح الْخَيْر، صَبَاح النُّور', say: 'ṣabāḥ al-khayr, ṣabāḥ an-nūr · sa-BAAH al-KHAYR, sa-BAAH an-NOOR', means: 'Good morning, morning of light' } },
      {
        say: 'Thanks and welcome, and “how are you,” with the reply that thanks God.',
        board: {
          title: 'Thanks and wellbeing',
          lines: [
            'شكرا   shukran — thank you',
            'عفوا   ʿafwan — you’re welcome (also: excuse me)',
            'كيف حالك؟   ←   الحمد لله',
            'الحمد لله   al-ḥamdu li-llāh — thank God, I’m well',
            'بخير، الحمد لله   bi-khayr — fine, thank God',
          ],
        },
      },
      { say: 'Another reply to شكرا: لا شكر على واجب, “no thanks for a duty.” It says that helping was no trouble at all. You will hear it often.' },
      { say: 'الحمد لله does more than answer “how are you?” People say it after a good meal, a safe trip or good news. It means “thank God.”' },
      { phrase: { text: 'الْحَمْدُ لِلَّه', say: 'al-ḥamdu li-llāh · al-HAM-du lil-LAAH', means: 'Thank God (I’m well; it went well)' } },
      {
        say: 'Now good news and plans. مبروك, “congratulations,” is answered with a blessing. إن شاء الله, “God willing,” goes with the future.',
        board: {
          title: 'Good news and plans',
          lines: [
            'مبروك   mabrūk — congratulations',
            'الله يبارك فيك   Allāh yubārik fīk — God bless you (reply)',
            'ما شاء الله   mā shāʾa llāh — wonderful! (admiration)',
            'إن شاء الله   in shāʾa llāh — God willing, hopefully',
            'كل عام وأنتم بخير   a happy holiday   ←   وأنتم بخير',
          ],
        },
      },
      { say: 'إن شاء الله goes with what has not happened yet: “See you tomorrow, God willing.” The future is in God’s hands. Tone tells you how firm the plan is.' },
      { say: 'ما شاء الله is different. It is for what is already here: a good result, a new baby, a lovely house. It is praise, and a wish that it stays safe.' },
      { phrase: { text: 'مَبْرُوك! اللَّه يُبَارِك فِيك', say: 'mabrūk! Allāh yubārik fīk · mab-ROOK! al-LAAH yu-BAA-rik FEEK', means: 'Congratulations! God bless you.' } },
      { phrase: { text: 'إِنْ شَاءَ اللَّه', say: 'in shāʾa llāh · in SHAA-ʾa l-LAAH', means: 'God willing' } },
      { phrase: { text: 'مَا شَاءَ اللَّه', say: 'mā shāʾa llāh · maa SHAA-ʾa l-LAAH', means: 'How wonderful! (God has willed it)' } },
      {
        say: 'One word does a hundred jobs: تفضل. It means “please, go ahead,” “here you are,” “come in,” “take it,” “have a seat.”',
        board: {
          title: 'تفضّل — the all-purpose offer',
          lines: [
            'تفضّل   tafaḍḍal — to a man',
            'تفضّلي   tafaḍḍalī — to a woman',
            'تفضّلوا   tafaḍḍalū — to a group',
            'Offer food, a seat, a turn, a door, the floor',
            'Reply: شكرا, or شكرا جزيلا, “thank you very much”',
          ],
        },
      },
      { say: 'When something is offered, take it with your right hand and say شكرا. Watch the other person: a handshake, a hand on the heart, a nod. Follow them.' },
      { say: 'Meeting someone new? تشرفنا, “we are honored,” is answered with الشرف لنا, “the honor is ours.” Both sides insist the honor belongs to the other.' },
      {
        check: {
          ask: 'Someone says صباح الخير. Which reply matches?',
          replies: ['عفوا', 'صباح النور', 'مساء النور'],
          right: 1,
          why: 'The answer swaps good for light: صباح النور. مساء النور answers مساء الخير, an evening greeting, and عفوا answers thanks.',
        },
      },
      {
        check: {
          ask: 'A friend shows you her new baby. Which phrase fits best?',
          replies: ['تفضل', 'لا شكر على واجب', 'ما شاء الله'],
          right: 2,
          why: 'ما شاء الله is the phrase of admiration for something good that is already here. تفضل offers something, and لا شكر على واجب answers thanks.',
        },
      },
      {
        check: {
          ask: 'A friend asks: ستأتي يوم الجمعة؟ “Will you come on Friday?” You hope so. Which reply?',
          replies: ['إن شاء الله', 'عفوا', 'مبروك'],
          right: 0,
          why: 'إن شاء الله, “God willing,” goes with a plan for the future. عفوا answers thanks, and مبروك congratulates.',
        },
      },
      {
        lab: {
          title: 'Umm Khalil’s greetings',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil greets everyone who comes in, and every greeting wants its answer. Answer her.',
          steps: [
            {
              do: 'Hear her greeting',
              ask: 'She says: السلام عليكم ورحمة الله. What do you answer?',
              replies: ['صباح الخير', 'عفوا', 'وعليكم السلام ورحمة الله'],
              right: 2,
              why: 'The greeting is answered with its own flip: وعليكم السلام, and you may add ورحمة الله, “and God’s mercy.”',
            },
            {
              do: 'Take the cup she holds out',
              ask: 'She says: تفضل. What do you say as you take it?',
              replies: ['مبروك', 'شكرا', 'إن شاء الله'],
              right: 1,
              why: 'تفضل is “here you are,” and you thank her: شكرا. Say شكرا جزيلا if you want to be warmer.',
            },
            {
              do: 'Hear her praise',
              ask: 'She says: ما شاء الله، لغتك العربية ممتازة. How do you answer?',
              replies: ['شكرا، الله يبارك فيك', 'عفوا', 'إن شاء الله'],
              right: 0,
              why: 'Thank her and return the blessing: الله يبارك فيك, “God bless you.” عفوا answers thanks, and you are the one being praised.',
            },
            {
              do: 'Hear her invitation',
              ask: 'She asks: ستزورنا غدا؟ “Will you visit us tomorrow?” You hope to. What do you say?',
              replies: ['ما شاء الله', 'لا شكر على واجب', 'إن شاء الله'],
              right: 2,
              why: 'A hope for tomorrow takes إن شاء الله, “God willing.” ما شاء الله is for something already here.',
            },
            {
              do: 'Hear her news',
              ask: 'She says: تخرجت حفيدتي اليوم. “My granddaughter graduated today.” You say…',
              replies: ['عفوا', 'مبروك!', 'تفضل'],
              right: 1,
              why: 'Good news calls for مبروك, “congratulations.” She will answer الله يبارك فيك, “God bless you.”',
            },
          ],
          record: 'Write the pair for each: a greeting, thanks, congratulations and a plan. Say each pair aloud.',
          after: 'Call, answer, call, answer. You have just held a real Arabic conversation.',
        },
      },
      { speak: { text: 'وَعَلَيْكُم السَّلَام', say: 'wa ʿalaykum as-salām · wa ʿa-LAY-kum as-sa-LAAM', means: 'And upon you, peace' } },
      { speak: { text: 'اللَّه يُبَارِك فِيك', say: 'Allāh yubārik fīk · al-LAAH yu-BAA-rik FEEK', means: 'God bless you' } },
      { speak: { text: 'إِنْ شَاءَ اللَّه', say: 'in shāʾa llāh · in SHAA-ʾa l-LAAH', means: 'God willing' } },
      { translate: { ask: 'Write in Arabic or romanization: the answer to صباح الخير.', accept: [...arabic('صباح النور'), ...roman('ṣabāḥ {a|e|}n-n{ū|ou}r', 'ṣabāḥ {a|e}l-n{ū|ou}r')], hint: 'the same ṣabāḥ, with light instead of good' } },
      { translate: { ask: 'Write in Arabic or romanization: “Congratulations!”', accept: [...arabic('مبروك', 'ألف مبروك'), ...roman('mabrūk', 'alf mabrūk')], hint: 'it starts with mab… and means “blessed”' } },
      {
        listen: {
          text: 'مَا شَاءَ اللَّه',
          ask: 'When would someone say this?',
          replies: ['To admire something good', 'To say goodbye', 'To ask for the bill'],
          right: 0,
          why: 'ما شاء الله is praise for something good that is already here, such as a baby, a house or a result.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you use إن شاء الله and ما شاء الله differently?',
          look: ['future', 'admire', 'God willing', 'praise', 'already'],
          model: 'إن شاء الله, “God willing,” goes with the future: plans and hopes. ما شاء الله is praise for something good that is already here, like a baby or a good result.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how to address people. Titles, first names, and the beautiful custom of calling a mother by her son’s name. Good work today.' },
    ],
    recap: [
      'Courtesy comes in pairs: السلام عليكم / وعليكم السلام, صباح الخير / صباح النور, شكرا / عفوا, مبروك / الله يبارك فيك.',
      'الحمد لله answers “How are you?” and also thanks God after good meals, trips and news.',
      'إن شاء الله goes with the future. ما شاء الله praises what is already here.',
      'تفضل offers anything: a seat, food, a turn. Answer with شكرا. Answer تشرفنا with الشرف لنا.',
    ],
    words: [
      { term: 'السَّلَامُ عَلَيْكُم (as-salāmu ʿalaykum)', means: 'peace be upon you', say: 'as-sa-LAA-mu ʿa-LAY-kum' },
      { term: 'وَعَلَيْكُم السَّلَام (wa ʿalaykum as-salām)', means: 'and upon you, peace', say: 'wa ʿa-LAY-kum as-sa-LAAM' },
      { term: 'صَبَاح النُّور (ṣabāḥ an-nūr)', means: 'good morning (the reply)', say: 'sa-BAAH an-NOOR' },
      { term: 'عَفْوًا (ʿafwan)', means: 'you’re welcome; excuse me', say: 'ʿAF-wan' },
      { term: 'الْحَمْدُ لِلَّه (al-ḥamdu li-llāh)', means: 'thank God', say: 'al-HAM-du lil-LAAH' },
      { term: 'مَبْرُوك (mabrūk)', means: 'congratulations', say: 'mab-ROOK' },
      { term: 'اللَّه يُبَارِك فِيك (Allāh yubārik fīk)', means: 'God bless you', say: 'al-LAAH yu-BAA-rik FEEK' },
      { term: 'إِنْ شَاءَ اللَّه (in shāʾa llāh)', means: 'God willing', say: 'in SHAA-ʾa l-LAAH' },
      { term: 'مَا شَاءَ اللَّه (mā shāʾa llāh)', means: 'how wonderful!', say: 'maa SHAA-ʾa l-LAAH' },
      { term: 'تَفَضَّل (tafaḍḍal)', means: 'please; here you are; go ahead', say: 'ta-FAD-dal' },
      { term: 'تَشَرَّفْنَا (tasharrafnā)', means: 'pleased to meet you', say: 'ta-shar-RAF-naa' },
      { term: 'الشَّرَف لَنَا (ash-sharaf lanā)', means: 'the honor is ours', say: 'ash-SHA-raf LA-naa' },
    ],
    homework: {
      deed: 'Learn five call-and-answer pairs and say them aloud',
      how: 'Write five pairs from this lesson on cards, the call on one side and its answer on the other. Practice them with a friend, a tutor or a language-exchange partner. With no partner, record both parts aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab302-3',
    title: 'Names and titles: يا أستاذ, حضرتك, أبو and أم',
    minutes: 14,
    goals: [
      'Address people with a title: يا أستاذ, يا دكتور, يا حاج',
      'Use حضرتك as a polite “you” and know when it fits',
      'Read names: ابن and بنت, and the “father of” and “mother of” names أبو and أم',
    ],
    steps: [
      {
        say: 'In English you call a stranger by a last name: Mr. Smith. In Arabic you call people by a title and a first name, and the title does the respect.',
        board: {
          title: 'ARAB 302 · Names and titles',
          lines: [
            'يا + title:   يا أستاذ   yā ustādh',
            'حضرتك   ḥaḍratak — “your presence,” a polite “you”',
            'أبو / أم + a son’s name:   أم خليل',
            'ابن / بنت:   son of / daughter of',
          ],
        },
      },
      { say: 'The calling word is يا, “O.” It goes before the name, and the name drops its ال. So it is يا أستاذ, never يا الأستاذ.' },
      {
        say: 'These titles work like “sir” and “madam,” but warmer. أستاذ is for any teacher, or any educated man. دكتور is for a doctor of any kind.',
        board: {
          title: 'Respectful titles',
          lines: [
            'أستاذ / أستاذة   ustādh / ustādha — teacher, sir, madam',
            'دكتور / دكتورة   duktūr / duktūra — doctor',
            'مهندس / مهندسة   muhandis / muhandisa — engineer',
            'حاج / حاجة   ḥājj / ḥājja — older man / woman',
            'سيدي / سيدتي   sayyidī / sayyidatī — sir / madam',
          ],
        },
      },
      { say: 'A title plus a first name is normal: يا دكتور أحمد. People use the first name after a title far more often than the family name.' },
      { say: 'حاج first meant someone who made the pilgrimage to Mecca. Today it is also a kind way to call any older man, and حاجة any older woman.' },
      { phrase: { text: 'أَهْلًا يَا أُسْتَاذ', say: 'ahlan yā ustādh · AH-lan yaa us-TAADH', means: 'Welcome, professor (sir)!' } },
      { phrase: { text: 'مَرْحَبًا يَا دُكْتُور أَحْمَد', say: 'marḥaban yā duktūr aḥmad · MAR-ha-ban yaa duk-TOOR AH-mad', means: 'Hello, Dr. Ahmad' } },
      {
        check: {
          ask: 'Which way of calling a teacher is built correctly?',
          replies: ['يا الأستاذ', 'أستاذ يا', 'يا أستاذ'],
          right: 2,
          why: 'يا comes first, and the name after it drops its ال: يا أستاذ. Never يا الأستاذ.',
        },
      },
      { say: 'You will be called things too. Samir calls you يا أستاذ. A shopkeeper may say يا أخي, “my brother,” an older woman يا ابني, “my son.”' },
      {
        say: 'Now “you.” أنت is correct and plain. حضرتك, “your presence,” is the polite “you” for someone older or senior.',
        board: {
          title: 'حضرتك — the polite “you”',
          lines: [
            'حضرتك   ḥaḍratak — to a man',
            'حضرتك   ḥaḍratik — to a woman (same spelling)',
            'حضرتك من فين؟   Egyptian: where are you from, sir?',
            'In formal letters: حضرتكم, سعادتكم',
            'Not sure? Go up a level.',
          ],
        },
      },
      { say: 'حضرتك is most common in Egypt and the Levant. It is a safe choice with someone older or new to you. With close friends it sounds stiff.' },
      { phrase: { text: 'حضرتك من فين؟', say: 'ḥaḍratak min fēn? · HAD-ra-tak min FEEN', means: 'Where are you from, sir? (Egyptian)' } },
      {
        say: 'Now a favorite custom: أبو and أم. Abū is “father of,” umm is “mother of.” A name like أم خليل means Khalil’s mother.',
        board: {
          title: 'أبو and أم — father of, mother of',
          lines: [
            'أبو خليل   Abū Khalīl — Khalil’s father',
            'أم خليل   Umm Khalīl — Khalil’s mother',
            'Usually the eldest son’s name, sometimes a daughter’s',
            'A title of respect, warmer than a first name',
            'يا أم خليل   O mother of Khalil',
          ],
        },
      },
      { say: 'In careful speech after يا, أبو becomes أبا: يا أبا خليل. In dialect people just say يا أبو خليل. Either way, it is warm.' },
      { say: 'In many places, calling a mother “Umm Khalil” is warmer and more polite than using her first name.' },
      { phrase: { text: 'هَذِهِ أُمّ خَلِيل', say: 'hādhihi umm khalīl · HAA-dhi-hi UMM kha-LEEL', means: 'This is Umm Khalil' } },
      {
        say: 'Now full names. Ibn is “son of,” bint is “daughter of.” Famous scholars are often known by an ibn name, like Ibn Sina.',
        board: {
          title: 'Reading a full name',
          lines: [
            'محمد بن علي   Muḥammad ibn ʿAlī — son of Ali',
            'فاطمة بنت أحمد   Fāṭima bint Aḥmad — daughter of Ahmad',
            'ابن سينا · ابن خلدون   Ibn Sīnā · Ibn Khaldūn',
            'عبد الله   ʿAbd Allāh — servant of God (one name)',
            'سمير, “evening companion” · نور, “light”',
          ],
        },
      },
      { say: 'In many Arab countries a woman keeps her own family name after she marries, so do not assume that a couple shares a surname.' },
      { say: 'Many names are real words. سمير, Samir, is a companion for evening talk. نور is “light,” أمل “hope,” كريم “generous.”' },
      {
        check: {
          ask: 'You hear the name أبو سمير. Who is he?',
          replies: ['Samir’s son', 'Samir’s teacher', 'Samir’s father'],
          right: 2,
          why: 'أبو means “father of.” Abū Samīr is Samir’s father: a man called by his son’s name.',
        },
      },
      {
        check: {
          ask: 'What does the name ابن سينا mean?',
          replies: ['Son of Sina', 'Father of Sina', 'Servant of Sina'],
          right: 0,
          why: 'ابن, ibn, is “son of.” Ibn Sīnā is “son of Sina.” “Father of” is أبو, and “servant of” is عبد.',
        },
      },
      {
        lab: {
          title: 'Greetings at the newsstand',
          at: 2,
          intro: 'Come to the newsstand. Customers come and go, and Samir greets each one by title. Greet them the way he does.',
          steps: [
            {
              do: 'Greet Samir',
              ask: 'Samir says: أهلا يا أستاذ! What does يا أستاذ say to you?',
              replies: ['A respectful “sir,” as to a teacher', 'Your family name', '“Brother,” as to a friend'],
              right: 0,
              why: 'أستاذ is a respectful title for a teacher or an educated man. “Brother” would be يا أخي.',
            },
            {
              do: 'A doctor walks in',
              ask: 'Dr. Leila, a physician, comes in. How do you greet her?',
              replies: ['يا ليلى', 'يا الدكتورة ليلى', 'يا دكتورة ليلى'],
              right: 2,
              why: 'Use يا, the title without ال, and her first name: يا دكتورة ليلى. A bare يا ليلى is too familiar for a stranger.',
            },
            {
              do: 'An older man comes in',
              ask: 'Samir says: الحاج أبو أحمد. How do you greet him respectfully?',
              replies: ['يا ولد', 'يا حاج', 'يا أنت'],
              right: 1,
              why: 'يا حاج is the kind, respectful way to call an older man. يا ولد means “hey, boy,” and يا أنت is rude.',
            },
            {
              do: 'Ask about the woman at the door',
              ask: 'Samir says: هذه أم خليل. What do you learn?',
              replies: ['She is a mother, and her son is named Khalil', 'Her first name is Umm', 'She is Khalil’s sister'],
              right: 0,
              why: 'Umm Khalil is a mother called by her son’s name. It is a warm way to address her.',
            },
            { do: 'Say who you are', see: 'You say: اسمي … تشرفنا. Samir answers: الشرف لنا. “The honor is ours.” Both of you insist that the honor belongs to the other.' },
          ],
          record: 'Write how you would greet a teacher, a doctor, an older man and a mother of three. Use يا and the right title.',
          after: 'Titles do the respect for you. Use them, and every stranger becomes a guest.',
        },
      },
      { speak: { text: 'أَهْلًا يَا أُسْتَاذ', say: 'ahlan yā ustādh · AH-lan yaa us-TAADH', means: 'Welcome, professor (sir)!' } },
      { speak: { text: 'مَرْحَبًا يَا دُكْتُور أَحْمَد', say: 'marḥaban yā duktūr aḥmad · MAR-ha-ban yaa duk-TOOR AH-mad', means: 'Hello, Dr. Ahmad' } },
      { speak: { text: 'تَشَرَّفْنَا', say: 'tasharrafnā · ta-shar-RAF-naa', means: 'Pleased to meet you' } },
      { translate: { ask: 'Write in Arabic or romanization: “Hello, professor!”', accept: [...arabic('أهلا يا أستاذ', 'مرحبا يا أستاذ'), ...arabic('أهلا يا دكتور', 'مرحبا يا دكتور'), ...roman('{ahlan|marḥaban|marḥaba} yā {u|o}stā{dh|z}', '{ahlan|marḥaban|marḥaba} yā d{u|o}kt{ū|o}r')], hint: 'a greeting, then yā and the teacher’s title' } },
      { translate: { ask: 'Write in Arabic or romanization: “Mother of Khalil”', accept: [...arabic('أم خليل'), ...roman('um{m|} khalīl')], hint: 'umm + Khalil’s name' } },
      {
        listen: {
          text: 'يَا دُكْتُورَة لَيْلَى',
          ask: 'Who is being addressed?',
          replies: ['A woman doctor', 'A man who teaches', 'An older man'],
          right: 0,
          why: 'يا دكتورة is “O doctor,” with the ـة of a woman. For a man it would be يا دكتور.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you politely address a teacher, a doctor, and a mother called Umm Khalil?',
          look: ['يا', 'title', 'first name', 'umm', 'mother'],
          model: 'I put يا before the title and the first name: يا أستاذ, يا دكتورة ليلى. For a mother I call her by her son’s name: يا أم خليل. The title does the respect.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last lesson: coffee, guests and the art of being a good host. Come hungry. Good work today.' },
    ],
    recap: [
      'Call people with يا, a title without ال, and a first name: يا أستاذ, يا دكتور أحمد, يا حاج.',
      'حضرتك is the polite “you” for someone older or senior, most common in Egypt and the Levant.',
      'أبو and أم plus a son’s name are warm titles: أم خليل is Khalil’s mother. ابن and بنت mean son of and daughter of.',
      'Many names are words: سمير is an evening companion, نور is light, كريم is generous.',
    ],
    words: [
      { term: 'يَا (yā)', means: 'O (when calling someone)', say: 'YAA' },
      { term: 'أُسْتَاذ (ustādh)', means: 'teacher, sir', say: 'us-TAADH' },
      { term: 'دُكْتُور (duktūr)', means: 'doctor', say: 'duk-TOOR' },
      { term: 'مُهَنْدِس (muhandis)', means: 'engineer', say: 'mu-HAN-dis' },
      { term: 'حَاجّ (ḥājj)', means: 'an older man (also a pilgrim)', say: 'HAAJJ' },
      { term: 'سَيِّدِي (sayyidī)', means: 'sir', say: 'SAY-yi-dee' },
      { term: 'حَضْرَتَك (ḥaḍratak)', means: 'you (polite)', say: 'HAD-ra-tak' },
      { term: 'أَبُو (abū)', means: 'father of', say: 'a-BOO' },
      { term: 'أُمّ (umm)', means: 'mother of', say: 'UMM' },
      { term: 'اِبْن (ibn)', means: 'son of', say: 'IBN' },
      { term: 'بِنْت (bint)', means: 'daughter of', say: 'BINT' },
      { term: 'أَخِي (akhī)', means: 'my brother', say: 'a-KHEE' },
    ],
    homework: {
      deed: 'Write how you would greet ten people, with title and name',
      how: 'List ten people you know or could meet: a teacher, a doctor, a neighbor, a shopkeeper. Beside each, write the Arabic you would use: يا and a title and a first name, or أبو or أم. Say each aloud. Then ask a speaker if it sounds right.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab302-4',
    title: 'Coffee, guests and generous refusals: the art of hosting',
    minutes: 14,
    goals: [
      'Take and serve Arabic coffee the way a guest and a host expect',
      'Accept and refuse an offer graciously, with the right words',
      'Welcome a guest, praise your host and say goodbye with the pairs that fit',
    ],
    steps: [
      {
        say: 'Hospitality, ḍiyāfa, is the heart of Arab social life. A guest is honored and fed. Today you learn both seats: the guest’s and the host’s.',
        board: {
          title: 'ARAB 302 · The art of hosting',
          lines: [
            'ضيف   ḍayf — guest',
            'مضيف   muḍīf — host (also: صاحب البيت)',
            'ضيافة   ḍiyāfa — hospitality',
            'Coffee comes first, always',
            'The guest accepts; the host insists',
          ],
        },
      },
      { say: 'Customs differ by country, family and region. What follows is common across much of the Arab world. Watch your hosts, and do as they do.' },
      {
        say: 'The coffee first. Arabic coffee is served in tiny cups from a long-spouted pot called the dallah.',
        board: {
          title: 'Arabic coffee, step by step',
          lines: [
            'The host pours a little at a time, the elder or guest first',
            'Take the small cup (فنجان) in your right hand',
            'The host refills it until you signal “enough”',
            'To signal, tilt the cup gently from side to side',
            'Dates (تمر) come with it; the coffee is plain, with cardamom',
          ],
        },
      },
      { say: 'Why the tilt? A cup left alone is refilled. Without the signal the host keeps pouring, because stopping would be the opposite of generous.' },
      { say: 'In Egypt and the Levant, coffee is often thick and boiled with sugar. In Egypt you order it سادة, “plain,” مظبوط, “medium,” or زيادة, “sweet.”' },
      { phrase: { text: 'تَفَضَّل، اِشْرَب قَهْوَة', say: 'tafaḍḍal, ishrab qahwa · ta-FAD-dal, ISH-rab QAH-wa', means: 'Please, have some coffee' } },
      { phrase: { text: 'قَهْوَة سَادَة، مِنْ فَضْلِك', say: 'qahwa sāda, min faḍlik · QAH-wa SAA-da, min FAD-lik', means: 'Plain coffee, please' } },
      {
        say: 'Now the dance of the offer. A host offers, and offers again. A first no is polite, and a third no means no. Refuse warmly, never coldly.',
        board: {
          title: 'Offer and generous refusal',
          lines: [
            'تفضل، خذ تمرة   Please, take a date',
            'شكرا، والله شبعان   Thanks, truly, I’m full (woman: شبعانة)',
            'هل تريد المزيد؟   Would you like more?',
            'شكرا، يكفي   Thanks, that’s enough',
            'الحمد لله، شبعت   Thank God, I’ve eaten well',
          ],
        },
      },
      { say: 'والله means “by God,” and adds sincerity: والله شبعان, “honestly, I’m full.” Put a hand on your chest as you say it. It is thanks, not rejection.' },
      { say: 'A good guest also accepts something. Refusing everything can hurt. Take one small piece, then use شكرا، يكفي for the rest.' },
      { phrase: { text: 'شُكْرًا، وَاللَّه شَبْعَان', say: 'shukran, wallāh shabʿān · SHUK-ran, wal-LAAH shab-ʿAAN', means: 'Thanks, honestly, I’m full' } },
      {
        check: {
          ask: 'Which hand takes the coffee cup?',
          replies: ['The left', 'Either: it makes no difference', 'The right'],
          right: 2,
          why: 'In most homes the right hand is used to give and take food and drink. Take the cup with your right hand.',
        },
      },
      {
        check: {
          ask: 'The host says هل تريد المزيد؟ You have had plenty. Which reply fits?',
          replies: ['إن شاء الله', 'شكرا، يكفي', 'مبروك'],
          right: 1,
          why: 'شكرا، يكفي is “thanks, that’s enough.” إن شاء الله is for plans, and مبروك is for congratulations.',
        },
      },
      {
        say: 'After the meal, thank the cook. These are dialect formulas, and very warm. The cook answers صحتين, “two healths,” or بالهنا والشفا.',
        board: {
          title: 'Thanking the host',
          lines: [
            'تسلم إيدك   tislam īdak — bless your hands (to the cook)',
            'سفرة دايمة   sufra dāyma — may your table always be set',
            'بالهنا والشفا   bi-l-hanā wa-sh-shifā — enjoy it (host to guest)',
            'الله يعطيك العافية   God give you health (thanks for the effort)',
            'الحمد لله   thank God',
          ],
        },
      },
      { phrase: { text: 'تسلم إيدك، سفرة دايمة', say: 'tislam īdak, sufra dāyma · TIS-lam EE-dak, SUF-ra DAAY-ma', means: 'Bless your hands; may your table always be set' } },
      {
        say: 'Hosts have their words as well. Welcome a guest, and say goodbye in pairs, too.',
        board: {
          title: 'Welcome and farewell',
          lines: [
            'أهلا وسهلا   ahlan wa sahlan — welcome',
            'البيت بيتك   al-bayt baytak — make yourself at home',
            'نورتنا   nawwartanā — you lit up our home',
            'منورة بأهلها   it is lit by its people (the reply)',
            'مع السلامة   ←   الله يسلمك   goodbye ← God keep you',
          ],
        },
      },
      { say: 'البيت بيتك is not a legal offer: no host expects you to move in. It means “relax, you are among family.” Answer it with شكرا and take the chair.' },
      { say: 'A guest brings something small: sweets, dates, fruit or flowers. Greet the elders first, and take off your shoes if the family’s are by the door.' },
      { say: 'When you leave, the host may say خليك شوي, “stay a bit.” Say شكرا، عندي موعد, “thanks, I have an appointment,” and promise to return, إن شاء الله.' },
      {
        check: {
          ask: 'The host says نورتنا, “you lit up our home.” Which reply fits?',
          replies: ['منورة بأهلها', 'مع السلامة', 'عفوا'],
          right: 0,
          why: 'منورة بأهلها, “it is lit by its people,” returns the compliment. مع السلامة is goodbye, and عفوا answers thanks.',
        },
      },
      {
        lab: {
          title: 'Umm Khalil’s tray',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil is your host now, and you are her guest. Take the coffee, answer her offers, and thank her.',
          steps: [
            { do: 'Sit and wait for the cup', see: 'Umm Khalil lifts the long-spouted dallah and pours a thimble of pale, cardamom-scented coffee. “تفضل,” she says, and holds the cup out. You take it with your right hand.' },
            {
              do: 'Finish the cup',
              ask: 'The cup is empty and she lifts the dallah again. You have had enough. What do you do?',
              replies: ['Hold it out for more', 'Set it down and say nothing', 'Tilt the cup gently from side to side'],
              right: 2,
              why: 'A gentle tilt is the signal for “enough.” If you only set it down, she will keep offering, out of generosity.',
            },
            {
              do: 'Refuse the plate of sweets',
              ask: 'She offers the sweets a third time: خذ، خذ! You are full. What do you say?',
              replies: ['عفوا', 'مع السلامة', 'شكرا، والله شبعان'],
              right: 2,
              why: 'Thank her warmly and say that you are truly full, with a hand on your chest. عفوا answers thanks, and مع السلامة is goodbye.',
            },
            {
              do: 'Thank her for the meal',
              ask: 'You have eaten well. What do you say to the cook?',
              replies: ['إن شاء الله', 'تسلم إيدك', 'مع السلامة'],
              right: 1,
              why: 'تسلم إيدك, “bless your hands,” praises the cook. She will answer صحتين or بالهنا والشفا.',
            },
            { do: 'Say goodbye', see: 'She says: خليك شوي! You smile. “شكرا، عندي موعد. مع السلامة.” She answers: الله يسلمك, and presses a small bag of dates into your hand.' },
          ],
          record: 'Write what you would say, in order, as a guest: greeting, the cup, a refusal, thanks and goodbye.',
          after: 'You can sit in any majlis now. Accept, refuse warmly, thank the cook. That is most of hosting.',
        },
      },
      { speak: { text: 'تَفَضَّل، اِشْرَب قَهْوَة', say: 'tafaḍḍal, ishrab qahwa · ta-FAD-dal, ISH-rab QAH-wa', means: 'Please, have some coffee' } },
      { speak: { text: 'شُكْرًا، وَاللَّه شَبْعَان', say: 'shukran, wallāh shabʿān · SHUK-ran, wal-LAAH shab-ʿAAN', means: 'Thanks, honestly, I’m full' } },
      { speak: { text: 'مَعَ السَّلَامَة', say: 'maʿa s-salāma · ma-ʿas-sa-LAA-ma', means: 'Goodbye (go with safety)' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thanks, that’s enough.”', accept: [...arabic('شكرا يكفي', 'شكرا كفاية', 'شكرا كفى'), ...roman('shukran yakfī', 'shukran kifāya', 'shukran kafā')], hint: 'shukran + yak… (it suffices)' } },
      { translate: { ask: 'Write in Arabic or romanization: “Welcome! Make yourself at home.”', accept: [...arabic('أهلا وسهلا البيت بيتك', 'أهلا البيت بيتك'), ...roman('ahlan wa sahlan {a|e|i|}l-b{ay|ei|ai|ē}t b{ay|ei|ai|ē}tak', 'ahlan {a|e|i|}l-b{ay|ei|ai|ē}t b{ay|ei|ai|ē}tak')], hint: 'ahlan … + “the house is yours”' } },
      {
        listen: {
          text: 'تَسْلَم إِيدَك',
          ask: 'Who might say this, and to whom?',
          replies: ['A guest to the cook', 'A host to a guest who is leaving', 'A teacher to a student'],
          right: 0,
          why: 'تسلم إيدك, “bless your hands,” is what you say to the person who cooked, once you have eaten.',
        },
      },
      {
        note: {
          prompt: 'Write the whole visit as a short script: greeting, coffee, an offer you refuse, thanks, goodbye. Use the pairs.',
          example: 'السلام عليكم. — وعليكم السلام، أهلا وسهلا. تفضل. — شكرا. — خذ تمرة! — شكرا، والله شبعان. تسلم إيدك. — صحتين. — مع السلامة. — الله يسلمك.',
        },
      },
      { pause: PAUSE },
      { say: 'That is ARAB 302. You can read it, hear it and sit in a majlis. Now go and use it. I will be listening, and the coffee is always on.' },
    ],
    recap: [
      'Coffee is poured a little at a time and taken in the right hand. Tilt the cup gently from side to side to say “enough.”',
      'A host offers again and again. Refuse warmly: شكرا، يكفي or شكرا، والله شبعان, a hand on your chest. Take one small piece.',
      'Thank the cook with تسلم إيدك. The cook answers صحتين or بالهنا والشفا.',
      'Welcome with أهلا وسهلا and البيت بيتك. Answer نورتنا with منورة بأهلها, and مع السلامة with الله يسلمك.',
    ],
    words: [
      { term: 'ضَيْف (ḍayf)', means: 'guest', say: 'DAYF' },
      { term: 'مُضِيف (muḍīf)', means: 'host', say: 'mu-DEEF' },
      { term: 'ضِيَافَة (ḍiyāfa)', means: 'hospitality', say: 'di-YAA-fa' },
      { term: 'فِنْجَان (finjān)', means: 'small coffee cup', say: 'fin-JAAN' },
      { term: 'تَمْر (tamr)', means: 'dates', say: 'TAMR' },
      { term: 'سَادَة (sāda)', means: 'plain (no sugar)', say: 'SAA-da' },
      { term: 'يَكْفِي (yakfī)', means: 'it is enough', say: 'YAK-fee' },
      { term: 'شَبْعَان (shabʿān)', means: 'full (woman: شَبْعَانَة)', say: 'shab-ʿAAN' },
      { term: 'تَسْلَم إِيدَك (tislam īdak)', means: 'bless your hands (to the cook)', say: 'TIS-lam EE-dak' },
      { term: 'سُفْرَة دَايْمَة (sufra dāyma)', means: 'may your table always be set', say: 'SUF-ra DAAY-ma' },
      { term: 'الْبَيْت بَيْتَك (al-bayt baytak)', means: 'make yourself at home', say: 'al-BAYT BAY-tak' },
      { term: 'نَوَّرْتَنَا (nawwartanā)', means: 'you lit up our home', say: 'naw-WAR-ta-naa' },
      { term: 'مَعَ السَّلَامَة (maʿa s-salāma)', means: 'goodbye', say: 'ma-ʿas-sa-LAA-ma' },
    ],
    homework: {
      deed: 'Act out a full visit, as guest and as host',
      how: 'With a friend or tutor, or aloud alone, act out a visit: greet, take coffee in your right hand, refuse once warmly, praise the cook, say goodbye. Then switch seats and be the host. Ten minutes each.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab302-5',
    title: 'Dialect detective: what, now, good and “not”',
    minutes: 13,
    goals: [
      'Place a speaker as Egyptian, Levantine, Gulf or Moroccan from a few small words',
      'Read a short dialect message and say what it means',
      'Choose one dialect for your own speech and keep to it',
    ],
    steps: [
      {
        say: 'Unit one gave you the map of Arabic. Unit two is practice. Today you read dialect like a detective, because a few small words give a speaker away.',
        board: {
          title: 'ARAB 302 · Lesson 5: Dialect detective',
          lines: [
            'Clue words: what · now · good · not',
            'Four words, four regions',
            'You do not need a whole dialect to place it',
            'Collect two or three clues, then decide',
          ],
        },
      },
      { say: 'Fuṣḥā uses one word for each of these. Every dialect has its own. Hear the same small word twice, and you already know where a voice comes from.' },
      {
        say: 'First, “what?” It is one of the most common words in any conversation.',
        board: {
          title: 'What?',
          lines: [
            'ماذا   mādhā — formal',
            'إيه   ēh — Egyptian',
            'شو   shū — Levantine',
            'شنو   shnū — Gulf, Iraqi and Moroccan',
          ],
        },
      },
      { say: 'Notice that شنو belongs to three regions at once. One clue is rarely enough, so collect a second one before you decide.' },
      { phrase: { text: 'إيه ده؟', say: 'ēh da? · AY da', means: 'What is this? (Egyptian)' } },
      { phrase: { text: 'شو بدّك؟', say: 'shū biddak? · SHOO BID-dak', means: 'What do you want? (Levantine, to a man)' } },
      { say: 'The Egyptian ده, “this,” and the Levantine بدّك, “you want,” are clues too. But learn “what” and “now” first.' },
      {
        say: 'Now “now.” This is the word that gives a speaker away fastest, because no two regions share it.',
        board: {
          title: 'Now',
          lines: [
            'الآن   al-ʾān — formal',
            'دلوقتي   dilwaʾti — Egyptian',
            'هلّق   hallaʾ — Levantine',
            'الحين   il-ḥīn — Gulf',
            'دابا   dāba — Moroccan',
          ],
        },
      },
      { phrase: { text: 'أبغى قهوة الحين', say: 'abghā gahwa il-ḥīn · AB-ghaa GAH-wa il-HEEN', means: 'I want coffee now (Gulf)' } },
      { phrase: { text: 'دلوقتي مش فاضي', say: 'dilwaʾti mish fāḍi · dil-WAʾ-ti mish FAA-di', means: 'I am not free now (Egyptian)' } },
      { say: 'Say الحين slowly. The ḥ is a breathy h from deep in the throat, one of the sounds that make Arabic sound like Arabic.' },
      {
        say: 'Last, “good” and “not.” Learn these four of each and most short messages open up.',
        board: {
          title: 'Good · not',
          lines: [
            'كويس   kwayyis — good (Egyptian)',
            'منيح   mnīḥ — good (Levantine)',
            'زين   zayn — good (Gulf)',
            'مش   mish — not (Egyptian, Levantine)',
            'مو   mū — not (Gulf, Iraqi)',
          ],
        },
      },
      { say: 'A trap: ماشي is “OK, deal” in Egyptian, but in Moroccan it is a word for “not.” Nearly opposite meanings, so always check a second clue.' },
      { phrase: { text: 'مو زين', say: 'mū zayn · moo ZAYN', means: 'Not good (Gulf)' } },
      { phrase: { text: 'منيح، شكرا', say: 'mnīḥ, shukran · mneeḥ, SHUK-ran', means: 'Good, thanks (Levantine)' } },
      { say: 'Speakers mix their own words with formal ones, so treat a clue as evidence, never as proof. Evidence adds up.' },
      { say: 'The method is simple. Look for the clue words, name the region each one points to, and trust the answer only when two clues agree.' },
      { say: 'Let us try it on three short messages. Name the clue words first, then the region.' },
      {
        check: {
          ask: 'A text says: هلّق شو بدّك؟ Which region does it point to?',
          replies: ['Egypt', 'The Levant', 'Morocco'],
          right: 1,
          why: 'هلّق, “now,” and شو, “what,” are both Levantine. Two clues that agree make a safe call.',
        },
      },
      {
        check: {
          ask: 'A message says: الحين أبغى قهوة. Which words are the Gulf clues?',
          replies: ['إيه and دلوقتي', 'شو and هلّق', 'الحين and أبغى'],
          right: 2,
          why: 'الحين is the Gulf “now” and أبغى the Gulf “I want.” إيه and دلوقتي are Egyptian, and شو and هلّق are Levantine.',
        },
      },
      {
        check: {
          ask: 'A Moroccan friend writes: هادشي ماشي مزيان. What does ماشي mean there?',
          replies: ['OK, deal', 'Goodbye', 'Not'],
          right: 2,
          why: 'In Moroccan ماشي means “not,” so the message says “this is not good.” In Egyptian the same word means “OK.”',
        },
      },
      {
        lab: {
          title: 'Four texts at the newsstand',
          at: 2,
          intro: 'Come to the newsstand. Samir has four friends’ texts pinned up. Put each one on the map.',
          steps: [
            {
              do: 'Read the first text',
              ask: 'It says: دلوقتي مش فاضي. Where is the sender from?',
              replies: ['Egypt', 'The Gulf', 'Morocco'],
              right: 0,
              why: 'دلوقتي, “now,” and مش, “not,” are Egyptian: “I am not free now.”',
            },
            {
              do: 'Read the second text',
              ask: 'It says: هلّق منيح، شو بدّك؟ Where is the sender from?',
              replies: ['Egypt', 'The Levant', 'The Gulf'],
              right: 1,
              why: 'هلّق, منيح and شو are all Levantine: “It is fine now, what do you want?”',
            },
            {
              do: 'Read the third text',
              ask: 'It says: الحين زين، أبغى قهوة. Where is the sender from?',
              replies: ['The Gulf', 'Egypt', 'The Levant'],
              right: 0,
              why: 'الحين, زين and أبغى are Gulf: “It is good now, I want coffee.”',
            },
            {
              do: 'Read the fourth text',
              ask: 'It says: دابا غادي نمشي. Which word means “now,” the quickest clue?',
              replies: ['غادي', 'نمشي', 'دابا'],
              right: 2,
              why: 'دابا, “now,” is the Moroccan clue. No other region uses it. (غادي, “going to,” is Maghrebi too, but it is not the word for “now.”)',
            },
            { do: 'Say them all in fuṣḥā', see: 'You answer all four friends in plain fuṣḥā: الآن لست متفرغا. Samir nods. “Not pretty, but every one of them understands you.”' },
          ],
          record: 'Which clue word was easiest to spot, and which dialect do you want to learn first? Say why.',
          after: 'Four texts, four regions. That is detective work, and you did it with five small words.',
        },
      },
      { speak: { text: 'إيه ده؟', say: 'ēh da? · AY da', means: 'What is this? (Egyptian)' } },
      { speak: { text: 'شو بدّك؟', say: 'shū biddak? · SHOO BID-dak', means: 'What do you want? (Levantine)' } },
      { speak: { text: 'الحين زين', say: 'il-ḥīn zayn · il-HEEN ZAYN', means: 'It is good now (Gulf)' } },
      { translate: { ask: 'Write in Arabic or romanization: “What do you want?” in Levantine, to a man.', accept: [...arabic('شو بدك', 'شو بدّك'), ...roman('sh{ū|o} b{i|}{dd|d}ak', 'sh{ū|o} bdak')], hint: 'shū + your “want”, with the Levantine bidd-' } },
      { translate: { ask: 'Write in Arabic or romanization: “Not good” in Egyptian.', accept: [...arabic('مش كويس'), ...roman('mish k{w|u}ayy{i|e}s', 'mish k{e|i}w{ay|ei}s', 'mish kwayyis')], hint: 'the Egyptian “not” + the Egyptian “good”' } },
      {
        listen: {
          text: 'هَلَّق مْنِيح، شُكْرًا',
          ask: 'Where might the speaker be from?',
          replies: ['Morocco', 'The Levant', 'Egypt'],
          right: 1,
          why: 'هلّق, “now,” and منيح, “good,” are Levantine.',
        },
      },
      {
        listen: {
          text: 'دَابَا غَادِي',
          ask: 'Which clue word do you hear first?',
          replies: ['“Now,” the Moroccan دابا', '“What,” the Egyptian إيه', '“Good,” the Gulf زين'],
          right: 0,
          why: 'دابا, dāba, is the Moroccan “now.” It is the quickest way to tell Darija from the other dialects.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell where a speaker is from, and why do you want more than one clue?',
          look: ['clue', 'now', 'two', 'region', 'word'],
          model: 'I listen for small clue words like “now,” “what,” “good” and “not,” and I name the region each one points to. One word can be shared or tricky, so I trust it only when two clues agree.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the courtesy pairs for harder days, illness, journeys and loss. They are the ones most learners never get taught. Good work today.' },
    ],
    recap: [
      'Four clue words place a dialect fast: “what” (إيه, شو, شنو), “now” (دلوقتي, هلّق, الحين, دابا), “good” and “not”.',
      'Egyptian: إيه, دلوقتي, كويس, مش. Levantine: شو, هلّق, منيح, مش. Gulf: شنو, الحين, زين, مو. Moroccan: دابا.',
      'Trust a call only when two clues agree: شنو is shared, and ماشي is “OK” in Egyptian but “not” in Moroccan.',
      'Pick one dialect for your own speech and keep fuṣḥā for reading, writing and formal greetings.',
    ],
    words: [
      { term: 'إيه (ēh)', means: 'what? (Egyptian)', say: 'AY' },
      { term: 'شو (shū)', means: 'what? (Levantine)', say: 'SHOO' },
      { term: 'شنو (shnū)', means: 'what? (Gulf, Iraqi, Moroccan)', say: 'SHNOO' },
      { term: 'دلوقتي (dilwaʾti)', means: 'now (Egyptian)', say: 'dil-WAʾ-ti' },
      { term: 'هلّق (hallaʾ)', means: 'now (Levantine)', say: 'HAL-laʾ' },
      { term: 'الحين (il-ḥīn)', means: 'now (Gulf)', say: 'il-HEEN' },
      { term: 'دابا (dāba)', means: 'now (Moroccan)', say: 'DAA-ba' },
      { term: 'كويس (kwayyis)', means: 'good (Egyptian)', say: 'KWAY-yis' },
      { term: 'منيح (mnīḥ)', means: 'good (Levantine)', say: 'mneeh' },
      { term: 'زين (zayn)', means: 'good (Gulf)', say: 'ZAYN' },
      { term: 'مش (mish)', means: 'not (Egyptian, Levantine)', say: 'MISH' },
      { term: 'مو (mū)', means: 'not (Gulf, Iraqi)', say: 'MOO' },
    ],
    homework: {
      deed: 'Tally the clue words in ten minutes of real dialect',
      how: '1. Pick a ten-minute clip of a series, a vlog or a song in an Arabic dialect. 2. Make four columns on paper: what, now, good, not. 3. Each time you hear a clue word, add a tick. 4. Decide the region, then check it against the clip’s description or the channel’s country. 5. Keep the sheet.',
      link: 'https://en.wikipedia.org/wiki/Varieties_of_Arabic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab302-6',
    title: 'Courtesy for hard days: illness, trips and sad news',
    minutes: 13,
    goals: [
      'Answer a wish for your health and a welcome back from a trip',
      'Say the right words to someone who has lost a relative',
      'Keep joyful and sad formulas apart so none lands wrong',
    ],
    steps: [
      {
        say: 'In unit one you learned the happy pairs. Life also brings illness, journeys and loss, and Arabic has a pair for each. Using them is a kindness.',
        board: {
          title: 'ARAB 302 · Lesson 6: Hard days',
          lines: [
            'سلامتك   ←   الله يسلمك   (illness)',
            'حمد لله على السلامة   ←   الله يسلمك   (a trip)',
            'البقاء لله   (loss)',
            'Joy and grief never share a formula',
          ],
        },
      },
      { say: 'Start with illness. To a sick friend you say سلامتك, “your safety,” meaning “may you be well.” ألف سلامة, “a thousand safeties,” is warmer.' },
      { phrase: { text: 'سلامتك', say: 'salāmtak · sa-LAAM-tak', means: 'Get well (to a man)' } },
      { phrase: { text: 'ألف سلامة', say: 'alf salāma · ALF sa-LAA-ma', means: 'A thousand wishes for your safety (get well)' } },
      { say: 'The sick person answers الله يسلمك, “God keep you safe,” or آمين. To a woman, سلامتك is spelled the same and said salāmtik.' },
      { say: 'If someone else is ill, someone who is not there, say الله يشفيه, “God heal him,” or الله يشفيها for a woman.' },
      {
        say: 'Now a trip. When someone comes back from far away, you welcome them with a pair that thanks God for their safe return.',
        board: {
          title: 'Welcome back',
          lines: [
            'حمد لله على السلامة   — thank God you are safe',
            'الله يسلمك   — the reply, “God keep you”',
            'الحمد لله على سلامتك   — the formal form',
            'You say it to a colleague, a friend, a neighbor',
          ],
        },
      },
      { phrase: { text: 'حمد لله على السلامة', say: 'ḥamdillah ʿalā s-salāma · ham-dil-LAH ʿalas-sa-LAA-ma', means: 'Thank God for your safe return' } },
      { say: 'Use it for any return: a flight, a hospital stay, a long drive. It says “we were thinking of you.”' },
      { say: 'Then ask كيف كانت الرحلة؟, “How was the trip?” It shows real interest, and the traveler will happily tell you.' },
      {
        say: 'Last, loss. When a relative has died, say البقاء لله, “lasting belongs to God.” Say it quietly, with a hand on your heart, and keep it short.',
        board: {
          title: 'When someone has died',
          lines: [
            'البقاء لله   al-baqāʾ lillāh — condolences',
            'الله يرحمه   Allāh yirḥamuh — God have mercy on him',
            'الله يرحمها   Allāh yirḥamhā — … on her',
            'The family may answer شكرا or جزاك الله خيرا',
            'No congratulations, no jokes, no plans',
          ],
        },
      },
      { phrase: { text: 'البقاء لله', say: 'al-baqāʾ lillāh · al-ba-QAAʾ lil-LAAH', means: 'Condolences (God alone remains)' } },
      { phrase: { text: 'الله يرحمه', say: 'Allāh yirḥamuh · al-LAAH yir-HA-muh', means: 'God have mercy on him' } },
      { say: 'Learners make three mistakes with these formulas. Look at them, and you will not make them.',
        board: {
          title: 'Three mistakes',
          lines: [
            'مبروك at sad news — never',
            'عفوا as the answer to a wish — it answers thanks',
            'The wrong “you”: تفضّلي to a man',
            'Not sure? Plain and warm beats clever and wrong',
          ],
        },
      },
      { say: 'Unsure what to say? A sincere البقاء لله, or simply “I am sorry,” is always better than a cheerful phrase that lands wrong.' },
      { say: 'Notice that all of these are wishes, not statements. Arabic courtesy mostly works that way: you give the other person a blessing.' },
      {
        check: {
          ask: 'A colleague returns from two weeks abroad. What do you say?',
          replies: ['حمد لله على السلامة', 'مبروك', 'البقاء لله'],
          right: 0,
          why: 'حمد لله على السلامة welcomes someone back safely. مبروك congratulates, and البقاء لله is for a death.',
        },
      },
      {
        check: {
          ask: 'A friend has the flu. Which wish fits best?',
          replies: ['ما شاء الله', 'سلامتك', 'تشرفنا'],
          right: 1,
          why: 'سلامتك wishes the sick person safety and health. ما شاء الله praises something good, and تشرفنا is for meeting someone.',
        },
      },
      {
        check: {
          ask: 'A classmate says her grandfather died yesterday. What do you say?',
          replies: ['مبروك', 'إن شاء الله', 'البقاء لله'],
          right: 2,
          why: 'البقاء لله is the condolence formula. مبروك would be hurtful, and إن شاء الله is for a hope about the future.',
        },
      },
      {
        lab: {
          title: 'Umm Khalil’s news',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil hears all the news of the neighborhood, good and bad. Answer each piece the way a neighbor should.',
          steps: [
            {
              do: 'Hear about her son',
              ask: 'Her son has just walked in from his trip, and she says: ابني رجع! “My son is back!” You turn to him and say…',
              replies: ['البقاء لله', 'حمد لله على السلامة', 'مبروك'],
              right: 1,
              why: 'A return calls for حمد لله على السلامة, said to the traveler. He answers الله يسلمك. (To his mother, about him, you would say الحمد لله على سلامته.)',
            },
            {
              do: 'Hear about her neighbor',
              ask: 'She says: جارتنا مريضة. “Our neighbor is ill.” You say…',
              replies: ['الله يشفيها', 'ما شاء الله', 'عفوا'],
              right: 0,
              why: 'الله يشفيها, “God heal her,” is the wish for a sick woman who is not present.',
            },
            {
              do: 'Hear her sad news',
              ask: 'Quietly she says: مات جدي. “My grandfather has died.” You say…',
              replies: ['تفضل', 'البقاء لله', 'مبروك'],
              right: 1,
              why: 'البقاء لله is the quiet condolence. Add الله يرحمه, “God have mercy on him,” if you like.',
            },
            {
              do: 'Cough a little',
              ask: 'She hears you cough and says: سلامتك! How do you answer?',
              replies: ['عفوا', 'مبروك', 'الله يسلمك'],
              right: 2,
              why: 'سلامتك is answered with الله يسلمك, “God keep you.” عفوا answers thanks.',
            },
            { do: 'Say goodbye', see: 'You stand, a hand on your heart. “الله يسلمك,” she says, “come back soon.” You promise, إن شاء الله, and the coffee stays warm for the next guest.' },
          ],
          record: 'Write one wish and its answer for a sick friend, a returning traveler and a family that has lost someone.',
          after: 'You now have a phrase for every kind of news. Few learners can say that.',
        },
      },
      { speak: { text: 'سلامتك', say: 'salāmtak · sa-LAAM-tak', means: 'Get well' } },
      { speak: { text: 'حمد لله على السلامة', say: 'ḥamdillah ʿalā s-salāma · ham-dil-LAH ʿalas-sa-LAA-ma', means: 'Thank God for your safe return' } },
      { speak: { text: 'البقاء لله', say: 'al-baqāʾ lillāh · al-ba-QAAʾ lil-LAAH', means: 'Condolences' } },
      { translate: { ask: 'Write in Arabic or romanization: “Get well soon.” Use the pair you learned.', accept: [...arabic('سلامتك', 'ألف سلامة', 'الف سلامة'), ...roman('salāmtak', 'salāmtik', 'alf salāma')], hint: 'one word meaning “your safety”' } },
      { translate: { ask: 'Write in Arabic or romanization: “God keep you.” (the answer to a get-well wish)', accept: [...arabic('الله يسلمك', 'الله يسلمك'), ...roman('{a|}llāh yisl{a|e}mak', 'allāh yislamik')], hint: 'Allāh + yisl… (keeps you safe)' } },
      {
        listen: {
          text: 'اللَّه يَرْحَمُه',
          ask: 'When would someone say this?',
          replies: ['After hearing that a man has died', 'Before a meal', 'When meeting someone new'],
          right: 0,
          why: 'الله يرحمه, “God have mercy on him,” is said about someone who has died.',
        },
      },
      {
        note: {
          prompt: 'Write the formula you would use for three people: one who is ill, one who just returned, one who lost a parent.',
          example: 'سلامتك → الله يسلمك. حمد لله على السلامة → الله يسلمك. البقاء لله, الله يرحمه.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: introducing yourself and others, which you will do in every conversation you ever have. Good work today.' },
    ],
    recap: [
      'Illness: سلامتك or ألف سلامة, answered with الله يسلمك. For a sick person who is not there, الله يشفيه.',
      'A safe return: حمد لله على السلامة, answered with الله يسلمك.',
      'A death: البقاء لله, then الله يرحمه or الله يرحمها. Keep it short and quiet.',
      'Never mix them: no مبروك at sad news, and no عفوا in place of an answer to a wish.',
    ],
    words: [
      { term: 'سلامتك (salāmtak)', means: 'get well (your safety)', say: 'sa-LAAM-tak' },
      { term: 'ألف سلامة (alf salāma)', means: 'a thousand safeties, get well', say: 'ALF sa-LAA-ma' },
      { term: 'آمين (āmīn)', means: 'amen', say: 'aa-MEEN' },
      { term: 'الله يسلمك (Allāh yislamak)', means: 'God keep you', say: 'al-LAAH yis-LA-mak' },
      { term: 'الله يشفيه (Allāh yishfīh)', means: 'God heal him', say: 'al-LAAH yish-FEEH' },
      { term: 'حمد لله على السلامة (ḥamdillah ʿalā s-salāma)', means: 'thank God you are safe', say: 'ham-dil-LAH ʿalas-sa-LAA-ma' },
      { term: 'البقاء لله (al-baqāʾ lillāh)', means: 'condolences', say: 'al-ba-QAAʾ lil-LAAH' },
      { term: 'الله يرحمه (Allāh yirḥamuh)', means: 'God have mercy on him', say: 'al-LAAH yir-HA-muh' },
      { term: 'جزاك الله خيرا (jazāka llāhu khayran)', means: 'God reward you well', say: 'ja-ZAA-ka llaa-hu KHAY-ran' },
      { term: 'مريض (marīḍ)', means: 'ill, sick (a man)', say: 'ma-REED' },
    ],
    homework: {
      deed: 'Record voice notes for a sick friend, a traveler and a loss',
      how: '1. Write three short messages in Arabic: get well, welcome back, and condolences. 2. Add the answer each one would get. 3. Record yourself saying each pair aloud on your phone. 4. Send the first message to a friend, tutor or language partner, and ask if it sounds natural.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab302-7',
    title: 'Introductions: who you are and where you are from',
    minutes: 13,
    goals: [
      'Introduce yourself in five sentences, in fuṣḥā and in dialect',
      'Introduce a friend, and ask someone’s name and home',
      'Match gender: طالب or طالبة, صديقي or صديقتي',
    ],
    steps: [
      {
        say: 'You will introduce yourself in every Arabic conversation you ever have. Today you build a clear five-sentence introduction and practice it.',
        board: {
          title: 'ARAB 302 · Lesson 7: Introductions',
          lines: [
            'اسمي …   My name is …',
            'أنا من …   I am from …',
            'أنا طالب / طالبة   I am a student',
            'أتعلم العربية   I am learning Arabic',
          ],
        },
      },
      { say: 'Fuṣḥā first. Say your name with اسمي, “my name,” then your home with أنا من, “I am from.” No verb is needed.' },
      { phrase: { text: 'اسمي سارة', say: 'ismī Sāra · IS-mee SAA-ra', means: 'My name is Sara' } },
      { phrase: { text: 'أنا من أمريكا', say: 'anā min amrīkā · a-NAA min am-REE-kaa', means: 'I am from America' } },
      { say: 'Notice there is no “am” in أنا طالب. As you learned in ARAB 102, Arabic leaves out the verb “to be” in the present.' },
      { say: 'Places work the same way. Put your own city after من: أنا من القاهرة is Cairo, أنا من عمّان is Amman, أنا من لندن is London.' },
      {
        say: 'Now what you do. A man says أنا طالب, a woman أنا طالبة. The same goes for أمريكي and أمريكية, and for every job.',
        board: {
          title: 'He and she',
          lines: [
            'أنا طالب   a man is a student',
            'أنا طالبة   a woman is a student',
            'أنا أمريكي / أمريكية   American',
            'هذا صديقي   this is my friend (a man)',
            'هذه صديقتي   this is my friend (a woman)',
          ],
        },
      },
      { phrase: { text: 'أنا طالبة وأتعلم العربية', say: 'anā ṭāliba wa-ataʿallam al-ʿarabiyya · a-NAA TAA-li-ba', means: 'I am a student and I am learning Arabic' } },
      { say: 'You may be asked what you do. A man answers أنا مهندس, “I am an engineer,” and a woman أنا مهندسة. Any job word works the same way.' },
      {
        say: 'Now ask the other person. The dialects ask the same two questions in different words.',
        board: {
          title: 'What is your name? Where are you from?',
          lines: [
            'ما اسمك؟   mā ismuk — formal',
            'اسمك إيه؟   ismak ēh — Egyptian',
            'شو اسمك؟   shū ismak — Levantine',
            'من أين أنت؟   min ayna anta — formal',
            'إنت منين؟   inta mnēn — Egyptian',
          ],
        },
      },
      { say: 'Levantine says من وين إنت for “where are you from?” The names and places are the same everywhere. Only the question words change.' },
      { phrase: { text: 'هذه صديقتي ليلى', say: 'hādhihi ṣadīqatī Laylā · HAA-dhi-hi sa-DEE-qa-tee', means: 'This is my friend Layla' } },
      { say: 'Answer فرصة سعيدة, “a happy chance,” with الفرصة أسعد, “the chance is happier.” It is the same game of honor as تشرفنا and الشرف لنا.' },
      { phrase: { text: 'فرصة سعيدة', say: 'furṣa saʿīda · FUR-sa saʿ-EE-da', means: 'Pleased to meet you' } },
      { say: 'Speak slowly. A short, clear introduction beats a long, fast one, and people will gladly help you with the words you miss.' },
      {
        say: 'Put it together. That is five short sentences, and you can say them in about fifteen seconds.',
        board: {
          title: 'Your five sentences',
          lines: [
            '1. اسمي …',
            '2. أنا من …',
            '3. أنا طالب / طالبة   (or your job)',
            '4. أتعلم العربية',
            '5. فرصة سعيدة',
          ],
        },
      },
      {
        check: {
          ask: 'You are a woman. How do you say “I am a student”?',
          replies: ['أنا طالب', 'أنا طالبة', 'أنا طلاب'],
          right: 1,
          why: 'A woman adds ـة: أنا طالبة. أنا طالب is for a man, and طلاب is “students,” the plural.',
        },
      },
      {
        check: {
          ask: 'An Egyptian asks you: إنت منين؟ What is she asking?',
          replies: ['Where are you from?', 'What is your name?', 'How are you?'],
          right: 0,
          why: 'إنت منين is Egyptian for “where are you from?” The Levantine version is من وين إنت.',
        },
      },
      {
        check: {
          ask: 'Someone says فرصة سعيدة when you meet. Which reply fits?',
          replies: ['عفوا', 'مع السلامة', 'الفرصة أسعد'],
          right: 2,
          why: 'الفرصة أسعد, “the chance is happier,” returns the compliment. عفوا answers thanks, and مع السلامة is goodbye.',
        },
      },
      {
        lab: {
          title: 'Introduce yourself to the majlis',
          at: 0,
          intro: 'Come to the demonstration table. Four guests are waiting to meet you, and each wants a different part of your introduction.',
          steps: [
            {
              do: 'Greet the first guest',
              ask: 'He says: ما اسمك؟ What do you say?',
              replies: ['أنا طالب', 'اسمي …', 'من أين أنت؟'],
              right: 1,
              why: 'ما اسمك asks your name, so you give it: اسمي …, then your name.',
            },
            {
              do: 'Greet the second guest',
              ask: 'She says: من أين أنت؟ You are from Chicago, in the U.S. What do you say?',
              replies: ['أنا من أمريكا', 'اسمي أمريكا', 'أنا طالب'],
              right: 0,
              why: 'أنا من, “I am from,” and the place: أنا من أمريكا, or أنا من شيكاغو.',
            },
            {
              do: 'Greet the third guest',
              ask: 'He says: ماذا تدرس؟ “What do you study?” You say: أنا ____ العربية.',
              replies: ['أتعلم', 'طالبة', 'من'],
              right: 0,
              why: 'أتعلم العربية, “I am learning Arabic,” is the natural answer. طالبة would need a different sentence.',
            },
            {
              do: 'Introduce your friend',
              ask: 'Your friend Layla stands beside you. What do you say?',
              replies: ['هذا صديقتي', 'هذه صديقتي ليلى', 'هذا صديقي ليلى'],
              right: 1,
              why: 'A woman friend is هذه صديقتي, with the feminine هذه and ـتي. Both words must be feminine.',
            },
            { do: 'Close the introduction', see: 'You finish: “تشرفنا.” All four guests answer: “الشرف لنا!” Umm Khalil smiles and fills your cup. You have just introduced yourself in Arabic.' },
          ],
          record: 'Write your own five-sentence introduction in Arabic. Say it aloud twice.',
          after: 'Five sentences, said clearly. That is a real first impression.',
        },
      },
      { speak: { text: 'اسمي سارة', say: 'ismī Sāra · IS-mee SAA-ra', means: 'My name is Sara' } },
      { speak: { text: 'أنا من أمريكا', say: 'anā min amrīkā · a-NAA min am-REE-kaa', means: 'I am from America' } },
      { speak: { text: 'فرصة سعيدة', say: 'furṣa saʿīda · FUR-sa saʿ-EE-da', means: 'Pleased to meet you' } },
      { translate: { ask: 'Write in Arabic or romanization: “I am a student” (a woman speaking), “from America.”', accept: [...arabic('أنا طالبة من أمريكا', 'انا طالبة من امريكا'), ...roman('anā ṭāliba min amrīkā', 'ana ṭāliba min amrīka')], hint: 'anā + ṭāliba + min + the place' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is my friend” (a man).', accept: [...arabic('هذا صديقي'), ...roman('hā{dh|d|z}ā ṣadīqī', 'hā{dh|d|z}a ṣadīqī')], hint: 'hādhā + ṣadīq + my' } },
      {
        listen: {
          text: 'أَنَا مِنَ القَاهِرَة',
          ask: 'Which city is she from?',
          replies: ['Rabat', 'Riyadh', 'Cairo'],
          right: 2,
          why: 'القاهرة, al-Qāhira, is Cairo. Rabat is الرباط and Riyadh is الرياض.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you introduce yourself in Arabic, and what changes if you are a woman?',
          look: ['name', 'from', 'student', 'ة', 'learning'],
          model: 'I say اسمي and my name, أنا من and my home, أنا طالب or طالبة, and أتعلم العربية. A woman adds ـة to job words, like طالبة. Then I say فرصة سعيدة.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: invitations, and the friendly fight over the bill. Good work today.' },
    ],
    recap: [
      'An introduction in five sentences: اسمي …, أنا من …, أنا طالب or طالبة, أتعلم العربية, فرصة سعيدة.',
      'A woman adds ـة to words for what she is, and uses هذه and ـتي: أنا طالبة, هذه صديقتي.',
      'Ask: ما اسمك؟ and من أين أنت؟ In Egyptian: اسمك إيه؟ and إنت منين؟',
      'Answer فرصة سعيدة with الفرصة أسعد, and تشرفنا with الشرف لنا.',
    ],
    words: [
      { term: 'اسمي (ismī)', means: 'my name is', say: 'IS-mee' },
      { term: 'أنا من (anā min)', means: 'I am from', say: 'a-NAA MIN' },
      { term: 'طالب (ṭālib)', means: 'student (a man)', say: 'TAA-lib' },
      { term: 'طالبة (ṭāliba)', means: 'student (a woman)', say: 'TAA-li-ba' },
      { term: 'أمريكي (amrīkī)', means: 'American (a man)', say: 'am-REE-kee' },
      { term: 'أتعلم (ataʿallam)', means: 'I am learning', say: 'a-ta-ʿAL-lam' },
      { term: 'صديقي (ṣadīqī)', means: 'my friend (a man)', say: 'sa-DEE-qee' },
      { term: 'صديقتي (ṣadīqatī)', means: 'my friend (a woman)', say: 'sa-DEE-qa-tee' },
      { term: 'فرصة سعيدة (furṣa saʿīda)', means: 'pleased to meet you', say: 'FUR-sa saʿ-EE-da' },
      { term: 'الفرصة أسعد (al-furṣa asʿad)', means: 'the pleasure is mine', say: 'al-FUR-sa as-ʿAD' },
    ],
    homework: {
      deed: 'Record a 30-second introduction of yourself in Arabic',
      how: '1. Write your five sentences in Arabic: name, home, what you do, learning Arabic, pleased to meet you. 2. Check the gender endings. 3. Record yourself on your phone, 30 seconds or less. 4. Send it to a tutor, a language partner or a friend who reads Arabic, and ask one thing to fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab302-8',
    title: 'Invitations and the friendly fight over the bill',
    minutes: 13,
    goals: [
      'Invite someone, accept an invitation and decline one kindly',
      'Offer to pay and answer when someone insists',
      'Close with a promise of “next time”',
    ],
    steps: [
      {
        say: 'In many Arab homes a meal is an honor you give, and a bill is a gift. Both sides argue to pay, and that is part of friendship. Today you join in.',
        board: {
          title: 'ARAB 302 · Lesson 8: Invitations',
          lines: [
            'أدعوك إلى الغداء   I invite you to lunch',
            'يسعدني ذلك   I would be glad to',
            'الحساب عليّ   the bill is on me',
            'المرة الجاية عليّ   next time is on me',
          ],
        },
      },
      { say: 'Customs differ, so watch your hosts. This is common: a meal invitation is a عزيمة (عزومة in Egypt), and the one who invites usually pays.' },
      { phrase: { text: 'أَدْعُوكَ إِلَى الغَدَاء', say: 'adʿūka ilā l-ghadāʾ · ad-ʿOO-ka ilal-gha-DAAʾ', means: 'I invite you to lunch' } },
      { phrase: { text: 'يُسْعِدُنِي ذَلِك', say: 'yusʿidunī dhālik · yus-ʿi-DU-nee DHAA-lik', means: 'I would be glad to (accepting)' } },
      {
        say: 'Among friends in Egypt you may hear عازمك على الغدا, “I am inviting you to lunch.” Here are ways to accept.',
        board: {
          title: 'Ways to accept',
          lines: [
            'يسعدني ذلك   I would be glad to',
            'بكل سرور   bi-kull surūr — with pleasure',
            'إن شاء الله   God willing (the day is not fixed)',
            'شكرا   thank you',
          ],
        },
      },
      {
        say: 'To decline, thank them, give a short reason and promise another time. A bare “no” sounds cold.',
        board: {
          title: 'Declining kindly',
          lines: [
            'شكرا، للأسف عندي موعد   thanks, sorry, I have plans',
            'المرة الجاية، إن شاء الله   next time, God willing',
            'Never just “no”: a reason and a promise',
          ],
        },
      },
      { say: 'The reason can be tiny: “I have an appointment” is enough. Do not invent a drama, and never leave an invitation unanswered.' },
      { phrase: { text: 'شكرا، للأسف عندي موعد', say: 'shukran, lil-asaf ʿindī mawʿid · SHUK-ran lil-A-saf', means: 'Thanks, sadly I have an appointment' } },
      {
        say: 'Now the bill. The host says الحساب عليّ. You offer to pay, and he says no. You offer again. He insists a third time, and now you may accept.',
        board: {
          title: 'The fight over the bill',
          lines: [
            'الحساب عليّ   the bill is on me',
            'لا لا، أنت ضيفي   no, you are my guest',
            'ممكن ندفع سوا؟   can we pay together?',
            'تسلم   thanks (Levantine, Egyptian)',
            'المرة الجاية عليّ   next time is on me',
          ],
        },
      },
      { say: 'The one who invited, or the elder, usually wins, and that is the point. Friends of equal age take turns. Offer twice, never more than three times.' },
      { say: 'In a restaurant, watch who reaches first. In some places the host quietly pays before the meal is even over.' },
      { phrase: { text: 'المرة الجاية عليّ', say: 'al-marra il-jāya ʿalayya · al-MAR-ra il-JAA-ya ʿa-LAY-ya', means: 'Next time is on me' } },
      { say: 'If you are the host, offer food three times and walk your guest to the door. That is how a host says “you matter to me.”' },
      { say: 'A guest who thanks warmly shows he understood. Look him in the eye, put a hand on your chest, and mean it.' },
      { say: 'Say it as you let him pay. It keeps the friendship even. And if you are the host, never let a guest see you reach for the bill.' },
      {
        check: {
          ask: 'You want to invite a teacher to lunch, in formal Arabic. Which is built correctly?',
          replies: ['أدعو إلى الغداء أنت', 'تفضل الغداء', 'أدعوك إلى الغداء'],
          right: 2,
          why: 'أدعوك إلى الغداء is “I invite you to lunch”: the verb, with you attached, then إلى and the meal.',
        },
      },
      {
        check: {
          ask: 'A host says الحساب عليّ and you would like to pay. What is the gracious way?',
          replies: ['Say thanks and leave without a word', 'Offer once or twice, and accept warmly if he insists', 'Argue until he gives in'],
          right: 1,
          why: 'Offering shows respect, and accepting shows you honor his generosity. Never argue past three tries, and never leave without thanking him.',
        },
      },
      {
        check: {
          ask: 'You let your host pay. Which closing line is gracious?',
          replies: ['عفوا', 'المرة الجاية عليّ، إن شاء الله', 'ما شاء الله'],
          right: 1,
          why: 'المرة الجاية عليّ, “next time is on me,” keeps the friendship even. عفوا answers thanks, and ما شاء الله praises something good.',
        },
      },
      {
        lab: {
          title: 'Lunch at Umm Khalil’s',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil is inviting you to lunch, and you are going to be a good guest from the invitation to the bill.',
          steps: [
            {
              do: 'Hear her invitation',
              ask: 'She says: أدعوك إلى الغداء يوم الجمعة. You would love to. What do you say?',
              replies: ['شكرا، يسعدني ذلك', 'عفوا', 'مبروك'],
              right: 0,
              why: 'يسعدني ذلك, “I would be glad to,” accepts warmly. عفوا answers thanks, and مبروك congratulates.',
            },
            {
              do: 'Ask what to bring',
              ask: 'She says: لا تحضر شيئا. “Bring nothing.” What do you do?',
              replies: ['Bring nothing at all', 'Bring something small, like dates or sweets', 'Bring a whole meal'],
              right: 1,
              why: 'A small gift is the custom, even when the host says not to. A whole meal would embarrass her.',
            },
            {
              do: 'Meet her on Friday',
              ask: 'The meal is over. She says: ممكن أطلب لك شاي؟ You have had enough. What do you say?',
              replies: ['شكرا، يكفي', 'مع السلامة', 'ما شاء الله'],
              right: 0,
              why: 'شكرا، يكفي, “thanks, that is enough,” declines warmly. Say it with a hand on your chest.',
            },
            {
              do: 'Reach for the bill',
              ask: 'At the café afterward she says: الحساب عليّ. You insist twice and she insists again. Now what?',
              replies: ['Insist a fourth time', 'Accept warmly, and promise next time', 'Leave without paying or thanking'],
              right: 1,
              why: 'After her third refusal, accept with thanks and promise المرة الجاية عليّ. Anything more becomes rude.',
            },
            { do: 'Say goodbye', see: 'You say: “المرة الجاية عليّ، إن شاء الله.” She laughs: “We will see!” and pats your arm. A good guest always leaves a reason to be invited back.' },
          ],
          record: 'Write the whole story of an invitation in order: invite, accept, small gift, the bill, goodbye.',
          after: 'You can now be invited, argue to pay and leave with the friendship stronger.',
        },
      },
      { speak: { text: 'أَدْعُوكَ إِلَى الغَدَاء', say: 'adʿūka ilā l-ghadāʾ · ad-ʿOO-ka ilal-gha-DAAʾ', means: 'I invite you to lunch' } },
      { speak: { text: 'يُسْعِدُنِي ذَلِك', say: 'yusʿidunī dhālik · yus-ʿi-DU-nee DHAA-lik', means: 'I would be glad to' } },
      { speak: { text: 'المرة الجاية عليّ', say: 'al-marra il-jāya ʿalayya · al-MAR-ra il-JAA-ya ʿa-LAY-ya', means: 'Next time is on me' } },
      { translate: { ask: 'Write in Arabic or romanization: “The bill is on me.”', accept: [...arabic('الحساب علي', 'الحساب عليّ'), ...roman('{a|e|i|}l-ḥis{ā|a}b ʿal{ayy|ayya|ēya|eya}')], hint: 'the bill + “on me”' } },
      { translate: { ask: 'Write in Arabic or romanization: “You are my guest.”', accept: [...arabic('أنت ضيفي', 'انت ضيفي', 'إنت ضيفي'), ...roman('{a|i}nta ḍayfī', 'anta ḍayfī', 'enta ḍēfi')], hint: 'you + my guest' } },
      {
        listen: {
          text: 'الحِسَابُ عَلَيَّ',
          ask: 'What does the speaker want to do?',
          replies: ['Pay the bill', 'Order more coffee', 'Say goodbye'],
          right: 0,
          why: 'الحساب عليّ is “the bill is on me,” a host’s offer to pay.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you handle a host who insists on paying, and why does it matter?',
          look: ['offer', 'insist', 'accept', 'next time', 'guest'],
          model: 'I offer once or twice, and if the host insists, I accept warmly and say المرة الجاية عليّ. It shows I honor the generosity, and it keeps the friendship even.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit: Arabic on the job, where these skills meet a desk, a client and a visitor. Good work today.' },
    ],
    recap: [
      'Invite with أدعوك إلى الغداء or, among Egyptian friends, عازمك على الغدا. Accept with يسعدني ذلك.',
      'Decline with thanks, a short reason and a promise: شكرا، للأسف عندي موعد، المرة الجاية إن شاء الله.',
      'The bill is a friendly fight: الحساب عليّ. Offer once or twice, then accept warmly if he insists.',
      'Close with المرة الجاية عليّ. Bring a small gift, and thank your host.',
    ],
    words: [
      { term: 'عزيمة (ʿazīma)', means: 'an invitation to a meal', say: 'ʿa-ZEE-ma' },
      { term: 'أدعوك (adʿūka)', means: 'I invite you', say: 'ad-ʿOO-ka' },
      { term: 'الغداء (al-ghadāʾ)', means: 'lunch', say: 'al-gha-DAAʾ' },
      { term: 'العشاء (al-ʿashāʾ)', means: 'dinner', say: 'al-ʿa-SHAAʾ' },
      { term: 'يسعدني (yusʿidunī)', means: 'it makes me glad', say: 'yus-ʿi-DU-nee' },
      { term: 'للأسف (lil-asaf)', means: 'sadly, unfortunately', say: 'lil-A-saf' },
      { term: 'موعد (mawʿid)', means: 'an appointment, a plan', say: 'MAW-ʿid' },
      { term: 'الحساب (al-ḥisāb)', means: 'the bill', say: 'al-hi-SAAB' },
      { term: 'ضيفي (ḍayfī)', means: 'my guest', say: 'DAY-fee' },
      { term: 'المرة الجاية (al-marra il-jāya)', means: 'next time (Egyptian, Levantine)', say: 'al-MAR-ra il-JAA-ya' },
    ],
    homework: {
      deed: 'Invite someone to coffee and host ten minutes with Arabic',
      how: '1. Write a short invitation using أدعوك, and send it to a friend, classmate or partner. 2. Set out dates, tea or coffee at home or a café. 3. Use at least five phrases from this lesson and lesson 4: offer, thanks, a refusal, the bill. 4. Note down what worked, and what you forgot.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab302-9',
    title: 'At the front desk: greeting, names and forms',
    minutes: 13,
    goals: [
      'Greet a guest and take his name and details at a front desk, in formal Arabic',
      'Write an Arabic name on a form, spelled the way he says it',
      'Know what a desk worker does, and when to call an interpreter',
    ],
    steps: [
      {
        say: 'Unit three is Arabic on the job. Today you work a front desk, at a clinic, a hotel or a library. Your first guest is Mr. Hassan Al-Masri.',
        board: {
          title: 'ARAB 302 · Lesson 9: The front desk',
          lines: [
            'Greet · ask the name · check the spelling',
            'Ask which language he prefers',
            'Offer a seat · hand him on to a colleague',
            'A desk worker is not an interpreter',
          ],
        },
      },
      { say: 'Your job is to welcome him, take his details correctly and pass him on kindly. A few sentences of good Arabic make all three easier.' },
      {
        say: 'Use formal Arabic at the desk. These are the sentences you will say twenty times a day.',
        board: {
          title: 'Desk phrases (formal)',
          lines: [
            'أهلا وسهلا، تفضل   welcome, please come in',
            'كيف يمكنني مساعدتك؟   how can I help you?',
            'ما اسمك الكامل؟   what is your full name?',
            'كيف يُكتب اسمك؟   how is your name written?',
            'لحظة من فضلك   one moment, please',
          ],
        },
      },
      { say: 'Formal Arabic is the safe choice at a desk. Every guest understands it, and it never sounds like you picked the wrong dialect.' },
      { phrase: { text: 'أَهْلًا وَسَهْلًا، تَفَضَّل بِالجُلُوس', say: 'ahlan wa sahlan, tafaḍḍal bi-l-julūs · AH-lan wa SAH-lan, ta-FAD-dal bil-ju-LOOS', means: 'Welcome, please have a seat' } },
      { phrase: { text: 'كَيْفَ يُمْكِنُنِي مُسَاعَدَتُك؟', say: 'kayfa yumkinunī musāʿadatuk? · KAY-fa yum-ki-NU-nee mu-SAA-ʿa-da-tuk', means: 'How can I help you?' } },
      { phrase: { text: 'مَا اسْمُكَ الكَامِل؟', say: 'mā ismuka l-kāmil? · maa IS-mu-kal-KAA-mil', means: 'What is your full name?' } },
      { phrase: { text: 'كَيْفَ يُكْتَبُ اسْمُك؟', say: 'kayfa yuktabu ismuk? · KAY-fa YUK-ta-bu IS-muk', means: 'How is your name written?' } },
      {
        say: 'Now the name itself. Arabic names have no single English spelling, and that is the first thing a desk worker learns.',
        board: {
          title: 'One name, many spellings',
          lines: [
            'محمد   Muhammad · Mohammed · Mohamed',
            'الـ   Al- · El- · Al (as in Al-Masri)',
            'Common order: first name · father’s name · family name',
            'Many women keep their own family name',
            'Copy the spelling on his ID',
          ],
        },
      },
      { say: 'All of those spellings are correct. So the rule is simple: ask him how it is written, and copy it exactly. Never “fix” it to the one you know.' },
      { say: 'Check the form against his ID card, بطاقة الهوية, and match the booking. Spell it back to him slowly, letter by letter if you need to.' },
      {
        say: 'These are the words on the forms you will see. You will meet them in Arabic and in English side by side.',
        board: {
          title: 'On the form',
          lines: [
            'الاسم الكامل   full name',
            'رقم الهاتف   phone number',
            'العنوان   address',
            'الموعد   appointment',
            'التوقيع   signature',
          ],
        },
      },
      { say: 'Do not guess from a name. A name does not tell you his religion, his dialect or whether he speaks English. Ask which language he prefers.' },
      { phrase: { text: 'أَيَّ لُغَةٍ تُفَضِّل؟', say: 'ayya lughatin tufaḍḍil? · AY-ya LU-gha-tin tu-FAD-dil', means: 'Which language do you prefer? (to a man)' } },
      { say: 'Keep his details private. Never read them aloud in the waiting room, and never discuss one guest with another.' },
      { say: 'For anything medical, legal or about money, call a trained interpreter. In the U.S., many clinics must offer one free; ask your manager.' },
      {
        say: 'Last, the handoff. Write a note your colleague can read in ten seconds: his name as spelled, the appointment, his language and one need.',
        board: {
          title: 'A handoff note',
          lines: [
            'Mr. Hassan Al-Masri, 10:30 appointment',
            'ID checked; spelling Hassan, as on his ID',
            'Prefers Arabic',
            'Needs: a form in Arabic, if we have one',
          ],
        },
      },
      {
        check: {
          ask: 'A man writes Mohamed on your sheet. His ID card says Muhammad. What do you do?',
          replies: ['Change it to the most common spelling', 'Leave it as it is without checking', 'Ask how he wants it written, and copy his ID'],
          right: 2,
          why: 'There is no single correct English spelling. Ask him, match his ID card and copy it exactly so his records match.',
        },
      },
      {
        check: {
          ask: 'The booking says Ahmad Al-Rashid. What can you safely tell from the name?',
          replies: ['Nothing about his dialect, beliefs or English: ask him', 'That he speaks only Arabic', 'That he follows one particular dialect'],
          right: 0,
          why: 'A name never tells you what language someone prefers. Ask أي لغة تفضل? and let him choose.',
        },
      },
      {
        check: {
          ask: 'The guest is much older than you. Which “you” is safe at the desk?',
          replies: ['إنت', 'حضرتك', 'يا ولد'],
          right: 1,
          why: 'حضرتك is the polite “you” for someone older or new to you, widely used in Egypt and the Levant. إنت is too casual, and يا ولد means “hey, boy.”',
        },
      },
      {
        lab: {
          title: 'The sign-in desk',
          at: 0,
          intro: 'Come to the demonstration table. It is set up as a front desk, with a sign-in sheet, a pen and the appointment book. Mr. Al-Masri is at the door.',
          steps: [
            {
              do: 'Welcome him',
              ask: 'He walks in. Which greeting is right?',
              replies: ['أهلا وسهلا، تفضل', 'مع السلامة', 'مبروك'],
              right: 0,
              why: 'أهلا وسهلا, تفضل welcomes him in. مع السلامة is goodbye, and مبروك congratulates.',
            },
            {
              do: 'Ask for his name',
              ask: 'You want his full name for the sheet. What do you say?',
              replies: ['كيف حالك؟', 'ما اسمك الكامل؟', 'من أين أنت؟'],
              right: 1,
              why: 'ما اسمك الكامل؟ asks for the full name. كيف حالك asks how he is, and من أين أنت asks where he is from.',
            },
            {
              do: 'Check the spelling',
              ask: 'He says Hassan, with two s’s. The sheet says Hasan. What do you do?',
              replies: ['Keep Hasan, it is shorter', 'Correct it to Hassan and show it to him', 'Leave both on the sheet'],
              right: 1,
              why: 'His spelling wins, as long as it matches his ID. Correct the sheet, then show it to him so he can see it is right.',
            },
            { do: 'Offer him a seat', see: 'You say: “تفضل بالجلوس. لحظة من فضلك.” He sits, and nods. “شكرا,” he says. The waiting room is quiet.' },
            { do: 'Write the handoff note', see: 'You write: Hassan Al-Masri, 10:30, ID checked, prefers Arabic. Your colleague reads it in ten seconds. “That is all I need,” she says.' },
          ],
          record: 'Write the handoff note for Mr. Al-Masri in English, in four short items.',
          after: 'That is a real front-desk routine. Employers value exactly this: calm, accurate and kind.',
        },
      },
      { speak: { text: 'أَهْلًا وَسَهْلًا، تَفَضَّل', say: 'ahlan wa sahlan, tafaḍḍal · AH-lan wa SAH-lan, ta-FAD-dal', means: 'Welcome, please come in' } },
      { speak: { text: 'كَيْفَ يُمْكِنُنِي مُسَاعَدَتُك؟', say: 'kayfa yumkinunī musāʿadatuk? · KAY-fa yum-ki-NU-nee mu-SAA-ʿa-da-tuk', means: 'How can I help you?' } },
      { speak: { text: 'لَحْظَة مِنْ فَضْلِك', say: 'laḥẓa min faḍlik · LAH-ẓa min FAD-lik', means: 'One moment, please' } },
      { translate: { ask: 'Write in Arabic or romanization: “How can I help you?” (formal).', accept: [...arabic('كيف يمكنني مساعدتك', 'كيف أستطيع مساعدتك'), ...roman('k{ay|ai}fa yumkinunī musāʿadat{ak|uk|ik|uka|aka}', 'k{ay|ai}fa astaṭīʿu musāʿadatak')], hint: 'kayfa + “can I” + “helping you”' } },
      { translate: { ask: 'Write in Arabic or romanization: “One moment, please.”', accept: [...arabic('لحظة من فضلك'), ...roman('laḥ{ẓ|dh|z|d}a min faḍl{ik|ak|ika|aka}')], hint: 'laḥẓa + min faḍlik' } },
      {
        listen: {
          text: 'مَا اسْمُكَ الكَامِل؟',
          ask: 'What is the person at the desk asking for?',
          replies: ['His address', 'His full name', 'His phone number'],
          right: 1,
          why: 'ما اسمك الكامل؟ is “what is your full name?” An address would be العنوان, and a phone number رقم الهاتف.',
        },
      },
      {
        listen: {
          text: 'لَحْظَة مِنْ فَضْلِك',
          ask: 'What is the speaker asking you to do?',
          replies: ['Wait a moment', 'Sign here', 'Come back tomorrow'],
          right: 0,
          why: 'لحظة من فضلك is “one moment, please.”',
        },
      },
      {
        note: {
          prompt: 'Write the handoff note for a guest you checked in today: his name as he spells it, the appointment, his language and one need.',
          example: 'Mr. Hassan Al-Masri, 10:30. ID checked. Spelling Hassan. Prefers Arabic. Needs a form in Arabic.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you write to a client in Arabic, with the right opening, the right closing and a careful look at the calendar. Good work today.' },
    ],
    recap: [
      'At a desk, use formal Arabic and حضرتك: أهلا وسهلا, كيف يمكنني مساعدتك؟, ما اسمك الكامل؟, لحظة من فضلك.',
      'An Arabic name has many correct English spellings. Ask how he writes it, check his ID and copy it exactly.',
      'Never guess language or beliefs from a name. Ask أي لغة تفضل؟ and keep details private.',
      'You are not an interpreter. For medical, legal and money matters call a trained one, and end with a clear handoff note.',
    ],
    words: [
      { term: 'استقبال (istiqbāl)', means: 'reception, front desk', say: 'is-tiq-BAAL' },
      { term: 'بطاقة الهوية (biṭāqat al-huwiyya)', means: 'ID card', say: 'bi-TAA-qat al-hu-WEE-ya' },
      { term: 'الاسم الكامل (al-ism al-kāmil)', means: 'full name', say: 'al-ISM al-KAA-mil' },
      { term: 'رقم الهاتف (raqm al-hātif)', means: 'phone number', say: 'RAQM al-HAA-tif' },
      { term: 'العنوان (al-ʿunwān)', means: 'address', say: 'al-ʿun-WAAN' },
      { term: 'استمارة (istimāra)', means: 'form', say: 'is-ti-MAA-ra' },
      { term: 'توقيع (tawqīʿ)', means: 'signature', say: 'taw-QEEʿ' },
      { term: 'لغة (lugha)', means: 'language', say: 'LU-gha' },
      { term: 'لحظة من فضلك (laḥẓa min faḍlik)', means: 'one moment, please', say: 'LAH-ẓa min FAD-lik' },
      { term: 'تفضل بالجلوس (tafaḍḍal bi-l-julūs)', means: 'please have a seat', say: 'ta-FAD-dal bil-ju-LOOS' },
    ],
    homework: {
      deed: 'Make a one-page Arabic desk card with a name-spelling box',
      how: '1. On one sheet of paper or a document, write the five desk phrases from this lesson, in Arabic with the romanization. 2. Add a box titled “Name spelling” with a line to write the name as he says it. 3. Add the words for full name, phone number, address and signature. 4. Read the card aloud twice. 5. Keep it, or show it to a tutor or language partner.',
      link: 'https://en.wikipedia.org/wiki/Arabic_name',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab302-10',
    title: 'Writing to a client: openings, closings and the calendar',
    minutes: 13,
    goals: [
      'Write a short, formal confirmation in Arabic with a proper opening and closing',
      'Name the days and check the client’s week and holidays before setting a date',
      'Answer seasonal greetings like رمضان كريم and عيد مبارك',
    ],
    steps: [
      {
        say: 'Your company has a client, Ms. Layla Haddad, visiting on Sunday. You must confirm the meeting in writing, and she reads Arabic.',
        board: {
          title: 'ARAB 302 · Lesson 10: Writing to a client',
          lines: [
            'Opening · the point · the details · closing',
            'Formal fuṣḥā, short sentences',
            'Check the calendar, then send',
            'A translator checks a draft; it does not write one',
          ],
        },
      },
      { say: 'Business writing is formal. Use fuṣḥā and short sentences, with a polite opening, even if you would speak a dialect with her face to face.' },
      {
        say: 'A confirmation email has four parts, and each has its own formula.',
        board: {
          title: 'A confirmation email',
          lines: [
            'السيدة ليلى حداد المحترمة   Dear Ms. Layla Haddad',
            'تحية طيبة وبعد،   Greetings,',
            'نود أن نؤكد موعدنا يوم الأحد   we confirm Sunday',
            'مع خالص التحية والتقدير   with sincere regards',
          ],
        },
      },
      { say: 'تحية طيبة وبعد means “good greetings, and now…” The message itself begins after it. Skip it and the email sounds abrupt.' },
      { phrase: { text: 'تَحِيَّة طَيِّبَة وَبَعْد', say: 'taḥiyya ṭayyiba wa-baʿd · ta-HEE-ya ṭay-YI-ba wa-BAʿD', means: 'Greetings, and now… (opening a letter)' } },
      { phrase: { text: 'نَوَدُّ أَنْ نُؤَكِّدَ مَوْعِدَنَا', say: 'nawaddu an nuʾakkida mawʿidanā · na-WAD-du an nu-ʾAK-ki-da maw-ʿI-da-naa', means: 'We would like to confirm our appointment' } },
      { phrase: { text: 'مَعَ خَالِصِ التَّحِيَّةِ وَالتَّقْدِير', say: 'maʿa khāliṣ at-taḥiyya wa-t-taqdīr · ma-ʿa KHAA-liṣ at-ta-HEE-ya wat-taq-DEER', means: 'With sincere regards and respect' } },
      {
        say: 'Now the days. You will name a day in every confirmation you write. Sunday is the first day of the week.',
        board: {
          title: 'The days of the week',
          lines: [
            'الأحد · الاثنين · الثلاثاء',
            'al-aḥad · al-ithnayn · ath-thulāthāʾ',
            'الأربعاء · الخميس',
            'al-arbiʿāʾ · al-khamīs',
            'الجمعة · السبت   al-jumʿa · as-sabt',
          ],
        },
      },
      { say: 'Check her week first. Friday is the rest day in most Arab countries, often with Saturday, but Lebanon and Morocco rest Saturday and Sunday. Ask her.' },
      { say: 'Holidays move. The Islamic calendar follows the moon, so Ramadan and the two Eids arrive about eleven days earlier each year. Look them up first.' },
      {
        say: 'Greet the season when it comes. These are pairs, like the ones you know.',
        board: {
          title: 'Seasonal greetings',
          lines: [
            'رمضان كريم   ←   الله أكرم',
            'عيد مبارك   ←   عيد مبارك',
            'كل عام وأنتم بخير   ←   وأنتم بخير',
            'Said during Ramadan and at the two Eids',
          ],
        },
      },
      { phrase: { text: 'رَمَضَان كَرِيم', say: 'Ramaḍān karīm · ra-ma-DAAN ka-REEM', means: 'A generous Ramadan (greeting)' } },
      { phrase: { text: 'عِيد مُبَارَك', say: 'ʿīd mubārak · ʿEED mu-BAA-rak', means: 'A blessed holiday' } },
      { say: 'Write the time so she can read it at a glance, and name the time zone. Western digits, 10:00, and Eastern digits, ١٠:٠٠, are both widely read.' },
      { say: 'WhatsApp is very widely used for business in the Arab world. Open a first message as formally as an email, and relax only once she does.' },
      { say: 'Use a translation app only to check a draft, never to write it. It misses courtesy and gets titles wrong. Ask a native reader to look it over.' },
      { say: 'Before you send, check four things: her name spelled right, the day and the date, the time with its time zone, and a warm closing.' },
      {
        check: {
          ask: 'Which opening suits a first email to a client you do not know?',
          replies: ['أهلا يا صديقي', 'تحية طيبة وبعد', 'شو الأخبار؟'],
          right: 1,
          why: 'تحية طيبة وبعد is the classic formal opening. The other two are friendly and informal.',
        },
      },
      {
        check: {
          ask: 'You plan a Friday meeting with a client in Cairo. What should you do first?',
          replies: ['Check her working days, since Friday is a rest day', 'Nothing: Friday is a normal workday everywhere', 'Set it for late at night'],
          right: 0,
          why: 'Friday is a rest day in Egypt, as in most Arab countries. Ask which days she works before you pick one.',
        },
      },
      {
        check: {
          ask: 'A client writes رمضان كريم. What is the reply?',
          replies: ['عفوا', 'مع السلامة', 'الله أكرم'],
          right: 2,
          why: 'الله أكرم, “God is more generous,” is the traditional answer. عفوا answers thanks, and مع السلامة is goodbye.',
        },
      },
      {
        lab: {
          title: 'Samir’s pile of letters',
          at: 2,
          intro: 'Come to the newsstand. Samir keeps a pile of business letters from his customers. Help him write a proper reply.',
          steps: [
            {
              do: 'Open the letter',
              ask: 'It begins تحية طيبة وبعد. What kind of letter is it?',
              replies: ['A birthday card', 'A note to a friend', 'A formal business letter'],
              right: 2,
              why: 'تحية طيبة وبعد opens a formal letter. A friend would just say أهلا.',
            },
            {
              do: 'Pick the day',
              ask: 'The customer is in Riyadh, and you want to meet on Friday. What should you do?',
              replies: ['Book it, Friday is always fine', 'Ask whether Friday works, since it is a rest day there', 'Write only “Friday,” with no date'],
              right: 1,
              why: 'Friday is a rest day in Saudi Arabia, so ask first. Always give the date as well as the day.',
            },
            {
              do: 'Answer the season’s greeting',
              ask: 'The letter ends with رمضان كريم. What do you add to your reply?',
              replies: ['الله أكرم', 'عفوا', 'البقاء لله'],
              right: 0,
              why: 'الله أكرم is the answer to رمضان كريم. It is a warm, expected touch.',
            },
            {
              do: 'Choose the closing',
              ask: 'Which closing suits a first business letter?',
              replies: ['مع السلامة', 'مع خالص التحية والتقدير', 'تفضل'],
              right: 1,
              why: 'مع خالص التحية والتقدير is the formal closing. مع السلامة is goodbye in speech.',
            },
            { do: 'Send it', see: 'Samir reads it twice and nods. “That is a letter a client keeps,” he says. You check the name, the day, the date and the closing, then you send it.' },
          ],
          record: 'Write the four parts of a confirmation in order: the name line, the opening, the point and the closing.',
          after: 'Formal, short and correct. That is what clients notice, and what they remember.',
        },
      },
      { speak: { text: 'تَحِيَّة طَيِّبَة وَبَعْد', say: 'taḥiyya ṭayyiba wa-baʿd · ta-HEE-ya ṭay-YI-ba wa-BAʿD', means: 'Greetings, and now…' } },
      { speak: { text: 'رَمَضَان كَرِيم', say: 'Ramaḍān karīm · ra-ma-DAAN ka-REEM', means: 'A generous Ramadan' } },
      { speak: { text: 'عِيد مُبَارَك', say: 'ʿīd mubārak · ʿEED mu-BAA-rak', means: 'A blessed holiday' } },
      { translate: { ask: 'Write in Arabic or romanization: the answer to رمضان كريم.', accept: [...arabic('الله أكرم', 'الله اكرم'), ...roman('{a|}llāhu akram', '{a|}llāh akram', 'allah akram')], hint: 'Allāh + “more generous”' } },
      { translate: { ask: 'Write in Arabic or romanization: “With sincere regards.”', accept: [...arabic('مع خالص التحية', 'مع خالص التحية والتقدير', 'مع التحية'), ...roman('maʿa khāliṣ at-taḥiyya', 'maʿa khāliṣ al-taḥiyya', 'maʿa t-taḥiyya', 'maʿa at-taḥiyya')], hint: 'maʿa + khāliṣ (sincere) + taḥiyya' } },
      {
        listen: {
          text: 'تَحِيَّة طَيِّبَة وَبَعْد',
          ask: 'Where would you hear or read this?',
          replies: ['At the start of a formal letter', 'At a dinner table', 'When saying goodbye'],
          right: 0,
          why: 'تحية طيبة وبعد opens a formal letter or email.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you write a formal confirmation in Arabic, and what do you check before sending?',
          look: ['opening', 'تحية', 'closing', 'day', 'date'],
          model: 'I open with تحية طيبة وبعد, state the point with نود أن نؤكد موعدنا, give the day, date and time, and close with مع خالص التحية. Before I send, I check her name, her working days, the date and the time zone.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you host a visitor in person, and the first ten minutes are the most important of the meeting. Good work today.' },
    ],
    recap: [
      'A formal Arabic email: a name line, تحية طيبة وبعد, the point (نود أن نؤكد موعدنا …), and مع خالص التحية والتقدير.',
      'The days: الأحد, الاثنين, الثلاثاء, الأربعاء, الخميس, الجمعة, السبت. Friday is a rest day in most Arab countries, often with Saturday.',
      'Ramadan and the Eids move about eleven days earlier each year, so look them up before you set a date.',
      'Answer رمضان كريم with الله أكرم and عيد مبارك with عيد مبارك. A translator only checks a draft.',
    ],
    words: [
      { term: 'تحية طيبة وبعد (taḥiyya ṭayyiba wa-baʿd)', means: 'greetings, and now (opening a letter)', say: 'ta-HEE-ya ṭay-YI-ba wa-BAʿD' },
      { term: 'مع خالص التحية (maʿa khāliṣ at-taḥiyya)', means: 'with sincere regards', say: 'ma-ʿa KHAA-liṣ at-ta-HEE-ya' },
      { term: 'موعد (mawʿid)', means: 'appointment', say: 'MAW-ʿid' },
      { term: 'نؤكد (nuʾakkid)', means: 'we confirm', say: 'nu-ʾAK-kid' },
      { term: 'الأحد (al-aḥad)', means: 'Sunday', say: 'al-A-had' },
      { term: 'الخميس (al-khamīs)', means: 'Thursday', say: 'al-kha-MEES' },
      { term: 'الجمعة (al-jumʿa)', means: 'Friday', say: 'al-JUM-ʿa' },
      { term: 'رمضان كريم (Ramaḍān karīm)', means: 'greeting during Ramadan', say: 'ra-ma-DAAN ka-REEM' },
      { term: 'الله أكرم (Allāh akram)', means: 'the reply: God is more generous', say: 'al-LAAH ak-RAM' },
      { term: 'عيد مبارك (ʿīd mubārak)', means: 'blessed holiday', say: 'ʿEED mu-BAA-rak' },
    ],
    homework: {
      deed: 'Write a short Arabic confirmation message and get it checked',
      how: '1. Invent a small meeting: a name, a day, a date and a time. 2. Write a confirmation in Arabic with the four parts: name line, تحية طيبة وبعد, the point, and the closing. 3. Check the day against a calendar, and the date for any holiday. 4. Send it to a tutor, a partner or a friend who reads Arabic, and ask one correction. 5. Save the corrected message.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab302-11',
    title: 'Hosting a visitor: small talk before business',
    minutes: 13,
    goals: [
      'Welcome a business visitor and ask about the trip and the family',
      'Offer a drink, a seat and a place to pray, and start the meeting gently',
      'Know the customs of the first ten minutes, and the thank-you after',
    ],
    steps: [
      {
        say: 'Your company hosts Mr. Khalid Al-Mansour, a buyer from Dubai, for the first time. You meet him at the door. Unit one’s courtesy is now your job.',
        board: {
          title: 'ARAB 302 · Lesson 11: Hosting a visitor',
          lines: [
            'Door · seat · drink · small talk · business',
            'The first ten minutes are the meeting',
            'Ask, do not assume',
            'A thank-you the same day',
          ],
        },
      },
      { say: 'In much of the Arab world, business follows friendship. The first minutes of a meeting are not wasted time. They are the meeting.' },
      {
        say: 'At the door, you say four things in order.',
        board: {
          title: 'At the door',
          lines: [
            'أهلا وسهلا بك   welcome',
            'نتشرف بزيارتكم   we are honored by your visit',
            'الحمد لله على السلامة   thank God you arrived safely',
            'كيف كانت الرحلة؟   how was the trip?',
          ],
        },
      },
      { phrase: { text: 'أَهْلًا وَسَهْلًا بِك، نَتَشَرَّفُ بِزِيَارَتِكُم', say: 'ahlan wa sahlan bik, natasharrafu bi-ziyāratikum · AH-lan wa SAH-lan BIK', means: 'Welcome, we are honored by your visit' } },
      { phrase: { text: 'كَيْفَ كَانَتِ الرِّحْلَة؟', say: 'kayfa kānati r-riḥla? · KAY-fa KAA-na-tir-RIH-la', means: 'How was the trip?' } },
      { say: 'About handshakes: greet with one if he offers. Across genders many people wait for the other to offer. A nod and a hand on the heart is always safe.' },
      { say: 'Offer a drink at once, coffee, tea or water. Serve him first, with your right hand, and join him with a cup of your own.' },
      { phrase: { text: 'مَاذَا تُحِبُّ أَنْ تَشْرَب؟', say: 'mādhā tuḥibbu an tashrab? · MAA-dhaa tu-HIB-bu an TASH-rab', means: 'What would you like to drink?' } },
      {
        say: 'Now the talk before business. Some topics are warm, and some are not. You choose the warm ones.',
        board: {
          title: 'Small talk that is safe',
          lines: [
            'The trip, the city, the weather',
            'كيف الأهل؟   how is the family?',
            'Food and what he enjoys',
            'Ask about family in general, not about his wife',
            'Skip arguments about money, politics or religion',
          ],
        },
      },
      { say: 'Ask كيف الأهل؟, “How is the family?” It is a standard, warm question. Expect الحمد لله, “thank God,” and a short answer.' },
      { phrase: { text: 'كَيْفَ الأَهْل؟', say: 'kayfa l-ahl? · KAY-fa l-AHL', means: 'How is the family?' } },
      { say: 'Ask about needs, not beliefs. The question هل تريد مكانا للصلاة؟ offers a quiet room for prayer. It is kind, and he is free to say no.' },
      { say: 'For a meal, ask his preferences first. Many guests eat halal, حلال, and avoid pork and alcohol. Asking is polite, and guessing is not.' },
      { say: 'Exchange cards with your right hand, or with both, and read his card before you put it away. It shows that you care who he is.' },
      { say: 'Begin the business gently. Say هل نبدأ؟, “shall we begin?” Leave extra time for coffee, and never rush a first meeting.' },
      {
        say: 'After the visit, send a thank-you the same day. It is short, and it closes the loop.',
        board: {
          title: 'The thank-you note',
          lines: [
            'السيد خالد المنصور المحترم',
            'تحية طيبة وبعد،',
            'شكرا على زيارتكم الكريمة',
            'مع خالص التحية والتقدير',
          ],
        },
      },
      {
        check: {
          ask: 'You are a woman host and the male guest does not offer his hand. What do you do?',
          replies: ['Take his hand firmly', 'Look away and say nothing', 'Greet warmly with a nod and a hand on your chest'],
          right: 2,
          why: 'A nod and a hand on the heart is warm and safe. Many people wait for the other person to offer a handshake across genders.',
        },
      },
      {
        check: {
          ask: 'What belongs at the start of a first meeting with an Arab client?',
          replies: ['A few minutes of coffee and talk about the trip', 'The contract, at once', 'The price list'],
          right: 0,
          why: 'Business follows friendship. A few minutes of coffee and small talk are part of the meeting, not a delay.',
        },
      },
      {
        check: {
          ask: 'Which question about family is the warm, safe one?',
          replies: ['ما اسم زوجتك؟', 'كم عمرك؟', 'كيف الأهل؟'],
          right: 2,
          why: 'كيف الأهل؟ asks about the family in general. Asking a man about his wife by name, or his age, is too personal for a first meeting.',
        },
      },
      {
        lab: {
          title: 'The visitor at the coffee corner',
          at: 1,
          intro: 'Come to the coffee corner. Today Umm Khalil plays the visiting buyer, and you are the host. Take her through the first ten minutes.',
          steps: [
            {
              do: 'Meet her at the door',
              ask: 'She arrives. Which words honor a visitor?',
              replies: ['نتشرف بزيارتكم', 'عفوا', 'مبروك'],
              right: 0,
              why: 'نتشرف بزيارتكم, “we are honored by your visit,” welcomes an important guest. عفوا answers thanks.',
            },
            {
              do: 'Ask about her journey',
              ask: 'Which question comes next?',
              replies: ['هل أنت طالبة؟', 'كم الحساب؟', 'كيف كانت الرحلة؟'],
              right: 2,
              why: 'كيف كانت الرحلة؟ shows interest in the person. The others are about work, or about her studies.',
            },
            {
              do: 'Offer a drink',
              ask: 'She says شكرا, but she looks unsure. What do you do?',
              replies: ['Pour only for yourself', 'Offer again kindly, with a choice of coffee or tea', 'Say nothing more'],
              right: 1,
              why: 'Offer again, kindly, with a choice. A first “thanks” is often polite, and a gentle second offer lets her say yes.',
            },
            {
              do: 'Ask about her family',
              ask: 'You want a warm opening question. Which one?',
              replies: ['كم راتبك؟', 'كيف الأهل؟', 'ما اسم زوجها؟'],
              right: 1,
              why: 'كيف الأهل؟ is warm and general. Money and a spouse’s name are too personal for a first meeting.',
            },
            { do: 'Begin the meeting', see: 'You say: “هل نبدأ؟” She nods and puts down her cup. The first ten minutes are done, and she is at ease. Business can begin now.' },
          ],
          record: 'Write the first ten minutes of a visit in order: door, trip, drink, family, start.',
          after: 'You hosted her well. The warm start is what makes the business go smoothly.',
        },
      },
      { speak: { text: 'أَهْلًا وَسَهْلًا بِك', say: 'ahlan wa sahlan bik · AH-lan wa SAH-lan BIK', means: 'Welcome' } },
      { speak: { text: 'كَيْفَ كَانَتِ الرِّحْلَة؟', say: 'kayfa kānati r-riḥla? · KAY-fa KAA-na-tir-RIH-la', means: 'How was the trip?' } },
      { speak: { text: 'مَاذَا تُحِبُّ أَنْ تَشْرَب؟', say: 'mādhā tuḥibbu an tashrab? · MAA-dhaa tu-HIB-bu an TASH-rab', means: 'What would you like to drink?' } },
      { translate: { ask: 'Write in Arabic or romanization: “How is the family?”', accept: [...arabic('كيف الأهل', 'كيف الاهل'), ...roman('k{ay|ai}fa {a|}l-ahl', 'kīf {a|}l-ahl', 'kīf il-ahl')], hint: 'kayfa + “the family”' } },
      { translate: { ask: 'Write in Arabic or romanization: “How was the trip?”', accept: [...arabic('كيف كانت الرحلة'), ...roman('k{ay|ai}fa kānat {a|}r-riḥla', 'k{ay|ai}fa kānati r-riḥla')], hint: 'kayfa + “was” + “the trip”' } },
      {
        listen: {
          text: 'نَتَشَرَّفُ بِزِيَارَتِكُم',
          ask: 'What is the host doing?',
          replies: ['Saying goodbye', 'Welcoming an honored visitor', 'Asking for the bill'],
          right: 1,
          why: 'نتشرف بزيارتكم is “we are honored by your visit,” a warm welcome.',
        },
      },
      {
        note: {
          prompt: 'Write a one-line report to your manager about the visit: who came, what was agreed and the next step.',
          example: 'Mr. Al-Mansour of Dubai visited today. We agreed on a first order of 200 units, and I will send the quote by Thursday.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what to do when you do not understand, and who to call when your Arabic is not enough. Good work today.' },
    ],
    recap: [
      'At the door: أهلا وسهلا بك, نتشرف بزيارتكم, then كيف كانت الرحلة؟ Serve a drink first, with your right hand.',
      'Business follows friendship: ask كيف الأهل؟ about the family in general, and talk about the trip, the city and food.',
      'Ask, do not assume: offer a place to pray, and ask about halal food before you order.',
      'Begin with هل نبدأ؟, and send a thank-you the same day: شكرا على زيارتكم الكريمة.',
    ],
    words: [
      { term: 'زيارة (ziyāra)', means: 'a visit', say: 'zi-YAA-ra' },
      { term: 'اجتماع (ijtimāʿ)', means: 'a meeting', say: 'ij-ti-MAAʿ' },
      { term: 'رحلة (riḥla)', means: 'a trip', say: 'RIH-la' },
      { term: 'نتشرف (natasharraf)', means: 'we are honored', say: 'na-ta-SHAR-raf' },
      { term: 'الأهل (al-ahl)', means: 'the family', say: 'al-AHL' },
      { term: 'شاي (shāy)', means: 'tea', say: 'SHAAY' },
      { term: 'حلال (ḥalāl)', means: 'permitted, halal', say: 'ha-LAAL' },
      { term: 'صلاة (ṣalāh)', means: 'prayer', say: 'sa-LAAH' },
      { term: 'بطاقة (biṭāqa)', means: 'a card', say: 'bi-TAA-qa' },
      { term: 'هل نبدأ؟ (hal nabdaʾ)', means: 'shall we begin?', say: 'hal NAB-daʾ' },
    ],
    homework: {
      deed: 'Prepare and rehearse a one-page plan for hosting a visitor',
      how: '1. Imagine a visitor to your workplace, school or club. 2. On one page, write the Arabic you would use at the door, for the trip, for a drink, for the family, to offer a prayer space and to begin. 3. Add a line about food: ask first. 4. Rehearse it aloud with a friend, tutor or partner, or record yourself. 5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab302-12',
    title: 'When you do not follow: repair phrases and interpreters',
    minutes: 13,
    goals: [
      'Ask for repetition, a slower pace and the meaning of a word, politely, in Arabic',
      'Confirm what you understood by saying it back',
      'Know when to call a trained interpreter, and never to guess',
    ],
    steps: [
      {
        say: 'You volunteer at a library desk. A woman asks for help in fast Arabic and you catch half. Every learner meets this, and there are skills for it.',
        board: {
          title: 'ARAB 302 · Lesson 12: When you do not follow',
          lines: [
            'Ask again · slow down · say it back',
            'A learner is not an interpreter',
            'Know who to call',
            'Never guess on something that matters',
          ],
        },
      },
      {
        say: 'First, repair phrases. Learn these five and you can stay in the conversation instead of leaving it.',
        board: {
          title: 'Repair phrases',
          lines: [
            'ممكن تعيد من فضلك؟   could you repeat?',
            'ببطء من فضلك   slowly, please',
            'ما فهمت   I did not understand',
            'أتكلم العربية قليلا   I speak a little Arabic',
            'ماذا تعني كلمة …؟   what does the word … mean?',
          ],
        },
      },
      { say: 'Do not nod and guess. A wrong guess costs her time, and it can cost more. Saying ما فهمت is honest, and people respect a learner who asks.' },
      { phrase: { text: 'مُمْكِن تُعِيد مِنْ فَضْلِك؟', say: 'mumkin tiʿīd min faḍlak? · MUM-kin ti-ʿEED min FAD-lak', means: 'Could you repeat, please? (to a man)' } },
      { phrase: { text: 'بِبُطْء مِنْ فَضْلِك', say: 'bi-buṭʾ min faḍlik · bi-BUṬʾ min FAD-lik', means: 'Slowly, please' } },
      { phrase: { text: 'مَا فَهِمْت', say: 'mā fahimt · maa fa-HIMT', means: 'I did not understand' } },
      { phrase: { text: 'أَتَكَلَّمُ العَرَبِيَّةَ قَلِيلًا', say: 'atakallamu l-ʿarabiyya qalīlan · a-ta-KAL-la-mul-ʿa-ra-BEE-ya qa-LEE-lan', means: 'I speak a little Arabic' } },
      { say: 'To a woman, say ممكن تعيدي, with a long ī. And say أتكلم العربية قليلا first. It sets her expectation, and she will usually slow down.' },
      { say: 'Ask for one word at a time: ماذا تعني كلمة …؟ Or point and say “this?” A photo of a form or a name on a card often helps more than words.' },
      {
        say: 'The heart of repair is confirming. You say back what you think she asked, in your simplest Arabic, and she answers نعم or لا.',
        board: {
          title: 'Say it back',
          lines: [
            'Say it short and simple: تريدين كتابا؟',
            'Wait for نعم, or for لا',
            'Point to the thing as you say it',
            'If it is still unclear, ask again',
          ],
        },
      },
      { say: 'Translation apps are fine for directions, opening hours and a shelf number. They are not safe for medical, legal or money questions.' },
      {
        say: 'Now the rule that protects people. Some conversations need a trained interpreter, and a learner is not one.',
        board: {
          title: 'When to call an interpreter',
          lines: [
            'Medical, legal, money, safety, school forms',
            'A trained interpreter, by phone or in person',
            'Never a child, and not a relative if you can avoid it',
            'In the U.S., many agencies must offer one free',
            'Ask your manager how it works here',
          ],
        },
      },
      { phrase: { text: 'لَحْظَة، سَأَطْلُبُ مُتَرْجِمًا', say: 'laḥẓa, sa-aṭlubu mutarjiman · LAH-ẓa, sa-AṬ-lu-bu mu-TAR-ji-man', means: 'One moment, I will ask for an interpreter' } },
      { say: 'Say it in Arabic, and she will relax. It is the honest, professional move, and it tells her that her question matters.' },
      { say: 'Keep her information private. Interpreters and staff keep what they hear confidential, and so should you.' },
      { say: 'Last, write it down. Note what she needed, what was done and which interpreter or form helped, so the next shift knows where to begin.' },
      {
        check: {
          ask: 'She speaks fast and you lose the thread. What is your first move?',
          replies: ['Nod and guess', 'Switch to loud English', 'Ask politely: ممكن تعيد ببطء من فضلك؟'],
          right: 2,
          why: 'Ask for a repeat, slowly. Guessing can send her away with the wrong answer, and loud English helps no one.',
        },
      },
      {
        check: {
          ask: 'A patient at your clinic’s desk needs her medication instructions explained in Arabic. Who should interpret?',
          replies: ['A trained interpreter', 'You, with your class Arabic', 'Her ten-year-old'],
          right: 0,
          why: 'Medical information needs a trained interpreter. A learner can make a dangerous mistake, and children should not be put in that position.',
        },
      },
      {
        check: {
          ask: 'You think you understood her request. What do you do next?',
          replies: ['Act on it without checking', 'Say it back in simple Arabic and wait for نعم or لا', 'Ask her to write it in English'],
          right: 1,
          why: 'Saying it back is how you catch a mistake before it matters. Wait for نعم or لا before you act.',
        },
      },
      {
        lab: {
          title: 'Samir at full speed',
          at: 2,
          intro: 'Come to the newsstand. Samir is in a hurry today and talks fast. Use your repair phrases, and keep calm.',
          steps: [
            {
              do: 'Hear Samir at full speed',
              ask: 'Samir talks fast and you lose him. What do you say?',
              replies: ['مبروك', 'ممكن تعيد ببطء من فضلك؟', 'عفوا'],
              right: 1,
              why: 'ممكن تعيد ببطء من فضلك؟ asks politely for a slower repeat. مبروك congratulates, and عفوا answers thanks.',
            },
            {
              do: 'Ask about one word',
              ask: 'He says a word you do not know: صحيفة. What do you ask?',
              replies: ['كيف حالك؟', 'أين المحطة؟', 'ماذا تعني كلمة صحيفة؟'],
              right: 2,
              why: 'ماذا تعني كلمة …؟ asks what one word means. Here صحيفة means “newspaper,” like جريدة.',
            },
            {
              do: 'Say it back',
              ask: 'He says: أريد جريدة اليوم. You think he wants today’s paper. How do you confirm?',
              replies: ['مع السلامة', 'الحساب عليّ', 'جريدة اليوم؟'],
              right: 2,
              why: 'Say back the key words with a question: جريدة اليوم؟ He will answer نعم or correct you.',
            },
            {
              do: 'Meet a hard question',
              ask: 'A customer asks about a legal letter she does not understand. What do you do?',
              replies: ['Explain it yourself', 'Say لحظة، سأطلب مترجما and call for an interpreter', 'Tell her to ask her son'],
              right: 1,
              why: 'A legal letter needs a trained interpreter. Telling her so, in Arabic, is honest and respectful.',
            },
            { do: 'Close the exchange', see: 'You say: “شكرا على صبرك.” Samir smiles. “You are not fluent yet,” he says, “but you know when to ask. That is worth more.”' },
          ],
          record: 'Write your five repair phrases and the one you would use first.',
          after: 'Repair is the skill that keeps a conversation alive. Every fluent speaker uses it too.',
        },
      },
      { speak: { text: 'مُمْكِن تُعِيد مِنْ فَضْلِك؟', say: 'mumkin tiʿīd min faḍlak? · MUM-kin ti-ʿEED min FAD-lak', means: 'Could you repeat, please?' } },
      { speak: { text: 'بِبُطْء مِنْ فَضْلِك', say: 'bi-buṭʾ min faḍlik · bi-BUṬʾ min FAD-lik', means: 'Slowly, please' } },
      { speak: { text: 'لَحْظَة، سَأَطْلُبُ مُتَرْجِمًا', say: 'laḥẓa, sa-aṭlubu mutarjiman · LAH-ẓa, sa-AṬ-lu-bu mu-TAR-ji-man', means: 'One moment, I will ask for an interpreter' } },
      { translate: { ask: 'Write in Arabic or romanization: “I did not understand.”', accept: [...arabic('ما فهمت', 'لم أفهم', 'لم افهم'), ...roman('mā fahimt', 'mā fhimt', 'lam afham')], hint: 'mā + “I understood”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Slowly, please.”', accept: [...arabic('ببطء من فضلك', 'ببطء لو سمحت'), ...roman('bi-buṭʾ min faḍl{ik|ak}', 'bi-buṭʾ law samaḥt', 'bibuṭ min faḍlik', 'bibuṭʾ min faḍlak')], hint: 'bi- + “slowness” + “please”' } },
      {
        listen: {
          text: 'مَا فَهِمْت',
          ask: 'What does the speaker mean?',
          replies: ['I understood everything', 'I did not understand', 'I am leaving now'],
          right: 1,
          why: 'ما فهمت is “I did not understand.” It is the honest first step to repair.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do when you do not follow, and when do you call an interpreter?',
          look: ['repeat', 'slowly', 'say it back', 'interpreter', 'medical'],
          model: 'I ask politely to repeat slowly, ask what a word means and say back what I understood. For medical, legal or money matters, I say I will call a trained interpreter and I do not guess.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit is your project: one real conversation, planned, held, checked and shown. Good work today.' },
    ],
    recap: [
      'Repair phrases keep a conversation alive: ممكن تعيد من فضلك؟ ببطء من فضلك. ما فهمت. أتكلم العربية قليلا.',
      'Ask what a word means with ماذا تعني كلمة …؟ and confirm by saying it back in simple Arabic, then wait for نعم or لا.',
      'A learner is not an interpreter: for medical, legal and money matters call a trained one, never a child.',
      'Say لحظة، سأطلب مترجما, keep her details private, and write down what was done for the next shift.',
    ],
    words: [
      { term: 'مترجم (mutarjim)', means: 'interpreter, translator', say: 'mu-TAR-jim' },
      { term: 'ممكن (mumkin)', means: 'could you? possible', say: 'MUM-kin' },
      { term: 'تعيد (tiʿīd)', means: 'you repeat', say: 'ti-ʿEED' },
      { term: 'ببطء (bi-buṭʾ)', means: 'slowly', say: 'bi-BUṬʾ' },
      { term: 'فهمت (fahimt)', means: 'I understood', say: 'fa-HIMT' },
      { term: 'قليلا (qalīlan)', means: 'a little', say: 'qa-LEE-lan' },
      { term: 'كلمة (kalima)', means: 'a word', say: 'KA-li-ma' },
      { term: 'تعني (taʿnī)', means: 'it means', say: 'TAʿ-nee' },
      { term: 'صحيح (ṣaḥīḥ)', means: 'correct, right', say: 'sa-HEEH' },
      { term: 'شكرا على صبرك (shukran ʿalā ṣabrik)', means: 'thank you for your patience', say: 'SHUK-ran ʿa-LAA SAB-rik' },
    ],
    homework: {
      deed: 'Find how one local place offers an interpreter, and make a repair card',
      how: '1. Pick a clinic, library, school or city office near you. 2. On its website or by phone, find how it offers language help or an interpreter, and write the steps. 3. On a card, write the five repair phrases in Arabic with the romanization. 4. Practice them aloud, then ask a friend to speak fast while you use them. 5. Keep the notes and the card.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab302-13',
    title: 'Your project, step 1: plan a real conversation',
    minutes: 13,
    goals: [
      'Choose a dialect and a partner for a real ten-minute conversation',
      'Write a one-page plan with a goal, a map of the talk and twenty phrases',
      'Set a date, stay safe and ask permission before recording',
    ],
    steps: [
      {
        say: 'Unit four is your project. For four lessons you carry one thing through: a real ten-minute conversation in Arabic, and a page that shows it.',
        board: {
          title: 'ARAB 302 · Lesson 13: Plan it',
          lines: [
            'The project: one real 10-minute conversation',
            '13 plan · 14 hold it · 15 check · 16 show',
            'You keep: a recording, a transcript, a page',
            'Today: dialect, partner, plan, date',
          ],
        },
      },
      { say: 'You already have everything you need: greetings, introductions, hosting and repair. The project puts those pieces together with a real person.' },
      {
        say: 'First two choices, which are the dialect and the partner. Make both before you do anything else.',
        board: {
          title: 'Choose a dialect and a partner',
          lines: [
            'ONE dialect: Egyptian, Levantine or Gulf',
            'Pick the one your partner or your people speak',
            'A friend, a tutor, a classmate or an exchange app',
            'A native speaker of that dialect, if you can',
          ],
        },
      },
      { say: 'Choose the dialect by who you will really meet. Egyptian and Levantine are common first choices. Tell your partner, so they speak it with you.' },
      { say: 'Finding a partner is easier than it sounds. A friend, a classmate, a tutor, an exchange app or a campus or library conversation hour all work.' },
      {
        say: 'Meeting someone new online or in person calls for care. Stay safe, and this is not optional.',
        board: {
          title: 'Stay safe with a new partner',
          lines: [
            'Keep to the app’s own chat and call',
            'Share no address, school, bank or ID details',
            'In person: meet in public, tell a friend',
            'Leave at once if anything feels wrong',
          ],
        },
      },
      { say: 'Set a small goal. Ten minutes is plenty. You will greet, introduce yourself, ask about their city and family, and thank them. Nothing more.' },
      {
        say: 'Draw a map of the talk, so you never freeze. Each stop uses a lesson you already know.',
        board: {
          title: 'A ten-minute map',
          lines: [
            '1. Greeting: السلام عليكم (lesson 2)',
            '2. Introductions (lesson 7)',
            '3. Where from; the family (lessons 7 and 11)',
            '4. A drink, an invitation (lessons 4 and 8)',
            '5. Thanks and goodbye',
          ],
        },
      },
      { say: 'Write twenty phrases on one page: the ones you most want to use. Mark which are in your dialect. Put your repair phrases at the top.' },
      {
        say: 'Recording is the heart of the project, because it lets you check your own work. And you must ask first.',
        board: {
          title: 'Ask before you record',
          lines: [
            'هل تسمح لي أن أسجل؟   may I record?',
            'Say why: for your own practice',
            'Ask first, every time, even a friend',
            'Share the file only if they say yes',
          ],
        },
      },
      { phrase: { text: 'هَلْ تَسْمَحُ لِي أَنْ أُسَجِّل؟', say: 'hal tasmaḥu lī an usajjil? · hal TAS-ma-hu LEE an u-SAJ-jil', means: 'May I record? (to a man)' } },
      { phrase: { text: 'أَنَا أَتَعَلَّمُ اللَّهْجَةَ المِصْرِيَّة', say: 'anā ataʿallamu l-lahja l-miṣriyya · a-NAA a-ta-ʿAL-la-mul-LAH-ja l-miṣ-REE-ya', means: 'I am learning the Egyptian dialect (say الشامية for Levantine, الخليجية for Gulf)' } },
      { phrase: { text: 'أَتَعَلَّمُ العَرَبِيَّةَ مُنْذُ سَنَة', say: 'ataʿallamu l-ʿarabiyya mundhu sana · a-ta-ʿAL-la-mul-ʿa-ra-BEE-ya MUN-dhu SA-na', means: 'I have been learning Arabic for a year' } },
      { phrase: { text: 'شُكْرًا عَلَى وَقْتِك', say: 'shukran ʿalā waqtik · SHUK-ran ʿa-LAA WAQ-tik', means: 'Thank you for your time' } },
      { say: 'Fix a date, and put it in your calendar. A plan with a date gets done, and one without a date waits forever. Tell your partner in one line.' },
      { say: 'Keep your plan to one page. You will carry it into the conversation, and a short plan is easier to use than a perfect one.' },
      {
        check: {
          ask: 'What is the best way to choose a dialect for your project?',
          replies: ['The one your partner or the people you will meet speak', 'The hardest one, for practice', 'All four, mixed together'],
          right: 0,
          why: 'Choose the dialect of the people you will really talk to, and keep to one. Mixing four makes it harder for both of you.',
        },
      },
      {
        check: {
          ask: 'You meet a partner on an exchange app. What is the safe way to begin?',
          replies: ['Share your home address to build trust', 'Keep to the app’s chat and call, and keep your details private', 'Move to a private chat and send money'],
          right: 1,
          why: 'Stay in the app, give no address or bank details, and leave if anything feels wrong. Trust grows slowly.',
        },
      },
      {
        check: {
          ask: 'Before you record the conversation, what do you do?',
          replies: ['Record quietly and listen later', 'Post it online to get feedback', 'Ask permission first: هل تسمح لي أن أسجل؟'],
          right: 2,
          why: 'Always ask permission before recording, and keep the file private unless your partner says it may be shared.',
        },
      },
      {
        lab: {
          title: 'The planning table',
          at: 0,
          intro: 'Come to the demonstration table. It is laid out like a planning desk, with a map, a calendar and a stack of blank pages. Plan your conversation here.',
          steps: [
            {
              do: 'Choose the dialect',
              ask: 'Your partner is from Amman, in Jordan. Which dialect do you choose?',
              replies: ['Levantine', 'Moroccan', 'Gulf'],
              right: 0,
              why: 'Amman is in the Levant, so Levantine is the natural choice. You would use شو, هلّق and بدّي.',
            },
            {
              do: 'Set the goal',
              ask: 'Which goal fits one ten-minute conversation?',
              replies: ['Discuss politics in depth', 'Teach them English grammar', 'Greet, introduce yourself, ask about their city, and thank them'],
              right: 2,
              why: 'A small, clear goal is one you can finish. Ten minutes of greetings and questions is a real conversation.',
            },
            {
              do: 'Order the page',
              ask: 'Which phrases go at the very top of your page?',
              replies: ['Goodbyes', 'Repair phrases, like ما فهمت', 'Compliments'],
              right: 1,
              why: 'Repair phrases are what keep you in the conversation when you get lost, so you want them within sight.',
            },
            { do: 'Fix the date', see: 'You write a date on the calendar, Saturday at five, and underline it. “A plan with a date,” says the professor, “is a promise to yourself.”' },
            { do: 'Send the message', see: 'You send your partner one line: the date, the time, the dialect and “about ten minutes.” A thumbs-up comes back. The project has begun.' },
          ],
          record: 'Write your plan in four lines: the dialect, the partner, the date and the five topics.',
          after: 'Plan done. The hardest part of any project is starting, and you have started.',
        },
      },
      { speak: { text: 'هَلْ تَسْمَحُ لِي أَنْ أُسَجِّل؟', say: 'hal tasmaḥu lī an usajjil? · hal TAS-ma-hu LEE an u-SAJ-jil', means: 'May I record?' } },
      { speak: { text: 'أَنَا أَتَعَلَّمُ اللَّهْجَةَ المِصْرِيَّة', say: 'anā ataʿallamu l-lahja l-miṣriyya · a-NAA a-ta-ʿAL-la-mul-LAH-ja l-miṣ-REE-ya', means: 'I am learning the Egyptian dialect' } },
      { speak: { text: 'شُكْرًا عَلَى وَقْتِك', say: 'shukran ʿalā waqtik · SHUK-ran ʿa-LAA WAQ-tik', means: 'Thank you for your time' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you for your time.”', accept: [...arabic('شكرا على وقتك', 'شكرا على وقتكم'), ...roman('shukran ʿalā waqt{ik|ak|ikum|uka}')], hint: 'shukran + “on your time”' } },
      { translate: { ask: 'Write in Arabic or romanization: “I am learning Arabic.”', accept: [...arabic('أنا أتعلم العربية', 'أتعلم العربية'), ...roman('{anā |}ataʿallam {a|}l-ʿarabiyya')], hint: 'ataʿallam + “the Arabic”' } },
      {
        listen: {
          text: 'هَلْ تَسْمَحُ لِي أَنْ أُسَجِّل؟',
          ask: 'What is the speaker asking?',
          replies: ['For permission to record', 'For the bill', 'For a seat'],
          right: 0,
          why: 'هل تسمح لي أن أسجل؟ is “may I record?” You always ask this first.',
        },
      },
      {
        note: {
          prompt: 'Write your plan in four lines: your dialect, your partner, your date and your five topics.',
          example: 'Levantine. With my tutor Rana. Saturday at 5. Greeting, introduction, her city, family, thanks.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you hold the conversation itself, with your plan in your hand. Good work today.' },
    ],
    recap: [
      'Choose ONE dialect, by whom you will really talk to, and a partner: a friend, tutor, classmate or exchange app.',
      'Stay safe: keep to the app’s own chat, share no private details, meet in public if in person, and leave if it feels wrong.',
      'Plan on one page: a small goal, a five-stop map of the talk and twenty phrases, with the repair phrases on top.',
      'Ask permission before recording (هل تسمح لي أن أسجل؟), and set a date in your calendar.',
    ],
    words: [
      { term: 'خطة (khuṭṭa)', means: 'a plan', say: 'KHUṬ-ṭa' },
      { term: 'محادثة (muḥādatha)', means: 'a conversation', say: 'mu-HAA-da-tha' },
      { term: 'لهجة (lahja)', means: 'dialect', say: 'LAH-ja' },
      { term: 'مصري (miṣrī)', means: 'Egyptian', say: 'MIS-ree' },
      { term: 'تسجيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
      { term: 'أسجل (usajjil)', means: 'I record', say: 'u-SAJ-jil' },
      { term: 'تسمح (tasmaḥ)', means: 'you allow', say: 'TAS-maḥ' },
      { term: 'هدف (hadaf)', means: 'a goal', say: 'HA-daf' },
      { term: 'وقت (waqt)', means: 'time', say: 'WAQT' },
      { term: 'منذ سنة (mundhu sana)', means: 'for a year, since a year ago', say: 'MUN-dhu SA-na' },
    ],
    homework: {
      deed: 'Choose a dialect and partner, and write your one-page plan',
      how: '1. Choose one dialect and one partner, and write down why. 2. Find the partner: ask a friend, a tutor, a classmate or a conversation group. 3. Write your one-page plan: goal, the five-stop map and twenty phrases with the repair phrases first. 4. Send the partner one line with a proposed date. 5. Put the date in your calendar. Keep to the safety rules from the lesson: stay in the app’s chat, share no private details, and meet in public.',
      link: 'https://en.wikipedia.org/wiki/Language_exchange',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab302-14',
    title: 'Your project, step 2: hold the conversation',
    minutes: 13,
    goals: [
      'Warm up, open the talk and ask permission to record',
      'Keep a conversation going with repair phrases and a plan',
      'Close warmly and save your recording the right way',
    ],
    steps: [
      {
        say: 'Today your plan meets a real person. Nerves are normal, and everyone who speaks a language well was once nervous in exactly this way.',
        board: {
          title: 'ARAB 302 · Lesson 14: Hold it',
          lines: [
            'Warm up · open · talk · repair · close',
            'Record with permission',
            'Ten minutes, not perfection',
            'Save the file straight afterward',
          ],
        },
      },
      {
        say: 'Warm up for five minutes before the call. A warm mouth speaks clearer Arabic.',
        board: {
          title: 'Warm up',
          lines: [
            'Say your five sentences aloud twice (lesson 7)',
            'Say the greeting pairs (lesson 2)',
            'Read your repair phrases',
            'Breathe, smile, sit up',
          ],
        },
      },
      { say: 'Open with the pair: السلام عليكم and وعليكم السلام. Then ask permission to record, and say why: it is for your own practice.' },
      { say: 'Let them talk too. Ask where they are from, how they like the food, what their city is like, and really listen. A good conversation is half listening.' },
      { phrase: { text: 'كَيْفَ نَقُولُ هَذَا بِالعَرَبِيَّة؟', say: 'kayfa naqūlu hādhā bi-l-ʿarabiyya? · KAY-fa na-QOO-lu HAA-dhaa bil-ʿa-ra-BEE-ya', means: 'How do we say this in Arabic?' } },
      { phrase: { text: 'مَرَّةً أُخْرَى مِنْ فَضْلِك', say: 'marratan ukhrā min faḍlik · mar-RA-tan UKH-raa min FAD-lik', means: 'Once more, please' } },
      {
        say: 'You will get stuck. Everybody does. These are the moves, and they are all in your plan.',
        board: {
          title: 'If you get stuck',
          lines: [
            'ممكن تعيد من فضلك؟',
            'ببطء من فضلك',
            'كيف نقول … بالعربية؟   how do we say …?',
            'Say it in English, then try it again in Arabic',
            'A pause is fine, and so is a mistake',
          ],
        },
      },
      { say: 'Mistakes are the work, not a failure. Say آسف, أخطأت (a woman says آسفة), correct it and go on. Your partner will trust you more for it.' },
      { phrase: { text: 'أَنَا آسِف، أَخْطَأْت', say: 'anā āsif, akhṭaʾt · a-NAA AA-sif, akh-ṬAʾT', means: 'I am sorry, I made a mistake (a man speaking)' } },
      { say: 'Do not stop the talk to write. Note a word to look up with a quick jot, and come back to it after the call.' },
      { say: 'Praise a clear speaker. كلامك واضح, “your speech is clear,” is kind, and it helps them slow down and keep it simple for you.' },
      {
        say: 'Close the way you closed in lesson 8: thanks, a warm word and a promise of next time.',
        board: {
          title: 'The close',
          lines: [
            'شكرا على وقتك   thank you for your time',
            'كان حديثا جميلا   it was a lovely talk',
            'مع السلامة   ←   الله يسلمك',
            'المرة الجاية، إن شاء الله   next time, God willing',
          ],
        },
      },
      { phrase: { text: 'كَانَ حَدِيثًا جَمِيلًا', say: 'kāna ḥadīthan jamīlan · KAA-na ha-DEE-than ja-MEE-lan', means: 'It was a lovely talk' } },
      { say: 'Right after the call, stop the recording and save the file with the date in its name. Write down three thoughts while they are fresh.' },
      { say: 'No partner today? A tutor’s lesson counts, and so does a recorded talk with any friend who speaks Arabic. The project needs a real second voice.' },
      {
        check: {
          ask: 'The call begins. What comes first?',
          replies: ['Greet with السلام عليكم and then ask permission to record', 'Ask to record at once, with no greeting', 'Start talking about work'],
          right: 0,
          why: 'Greet first, with السلام عليكم. Then ask: هل تسمح لي أن أسجل؟ and say why. Courtesy comes before the task.',
        },
      },
      {
        check: {
          ask: 'You use a wrong word and your partner looks puzzled. What next?',
          replies: ['End the call', 'Pretend it was right', 'Say آسف، أخطأت, or ask كيف نقول …؟ and try again'],
          right: 2,
          why: 'A mistake is normal. Say you are sorry, ask how to say it and try again. You will learn the right word for good.',
        },
      },
      {
        check: {
          ask: 'The call ends. What do you do right away?',
          replies: ['Delete the recording', 'Save the file with the date, and note three thoughts', 'Post it online'],
          right: 1,
          why: 'Save the file straight away with the date, and note your thoughts while they are fresh. Never post it without your partner’s clear yes.',
        },
      },
      {
        lab: {
          title: 'A practice call at the coffee corner',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has agreed to be your practice partner. Run your call, from the greeting to the goodbye.',
          steps: [
            {
              do: 'Begin the call',
              ask: 'She says: السلام عليكم. What do you answer?',
              replies: ['وعليكم السلام', 'عفوا', 'مبروك'],
              right: 0,
              why: 'The greeting is answered with its flip: وعليكم السلام.',
            },
            {
              do: 'Ask permission',
              ask: 'You want to record. What do you say?',
              replies: ['الحساب عليّ', 'هل تسمح لي أن أسجل؟', 'مع السلامة'],
              right: 1,
              why: 'هل تسمح لي أن أسجل؟ asks for permission. The others are about the bill and goodbye.',
            },
            {
              do: 'Get stuck',
              ask: 'She says a long sentence and you lose her. What do you do?',
              replies: ['Nod and smile', 'Hang up', 'Say ممكن تعيد ببطء من فضلك؟'],
              right: 2,
              why: 'Asking for a slow repeat keeps the conversation alive. Nodding and guessing only hides the problem.',
            },
            {
              do: 'Make a mistake',
              ask: 'You use the wrong word, and she smiles. What do you say?',
              replies: ['مبروك', 'تفضل', 'أنا آسف، أخطأت'],
              right: 2,
              why: 'أنا آسف، أخطأت, “I am sorry, I made a mistake,” is honest and warm. Then ask her for the right word.',
            },
            { do: 'Close the call', see: 'You say: “شكرا على وقتك، كان حديثا جميلا. المرة الجاية، إن شاء الله.” She answers: “الله يسلمك,” and you stop the recording. Ten minutes, done.' },
          ],
          record: 'Write the three things you want to look up after your call.',
          after: 'That is a whole conversation, from السلام عليكم to the goodbye. Now do it for real.',
        },
      },
      { speak: { text: 'كَيْفَ نَقُولُ هَذَا بِالعَرَبِيَّة؟', say: 'kayfa naqūlu hādhā bi-l-ʿarabiyya? · KAY-fa na-QOO-lu HAA-dhaa bil-ʿa-ra-BEE-ya', means: 'How do we say this in Arabic?' } },
      { speak: { text: 'أَنَا آسِف، أَخْطَأْت', say: 'anā āsif, akhṭaʾt · a-NAA AA-sif, akh-ṬAʾT', means: 'I am sorry, I made a mistake' } },
      { speak: { text: 'كَانَ حَدِيثًا جَمِيلًا', say: 'kāna ḥadīthan jamīlan · KAA-na ha-DEE-than ja-MEE-lan', means: 'It was a lovely talk' } },
      { translate: { ask: 'Write in Arabic or romanization: “How do we say this in Arabic?”', accept: [...arabic('كيف نقول هذا بالعربية', 'كيف نقول هذا بالعربي'), ...roman('k{ay|ai}fa naq{ū|o}l hā{dh|d|z}ā bi{-|}{a|}l-ʿarabiyya', 'k{ay|ai}fa naq{ū|o}lu hā{dh|d|z}ā bi{-|}{a|}l-ʿarabiyya')], hint: 'kayfa + “do we say” + “this” + “in Arabic”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Once more, please.”', accept: [...arabic('مرة أخرى من فضلك', 'مرة ثانية من فضلك', 'مرة تانية من فضلك'), ...roman('marra ukhrā min faḍl{ik|ak}', 'marratan ukhrā min faḍl{ik|ak}', 'marra thāniya min faḍl{ik|ak}', 'marra tānya min faḍl{ik|ak}')], hint: 'marra + “another” + “please”' } },
      {
        listen: {
          text: 'أَنَا آسِف، أَخْطَأْت',
          ask: 'What is the speaker saying?',
          replies: ['Thank you for your time', 'I am sorry, I made a mistake', 'Goodbye, see you soon'],
          right: 1,
          why: 'آسف is “sorry” and أخطأت is “I made a mistake.”',
        },
      },
      {
        note: {
          prompt: 'Write the three words or phrases you want to look up after your call, and why.',
          example: 'The word for “neighbor,” how to say “I live in,” and the Egyptian word for “later.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check your own work and improve it. Good luck with the call, and good work today.' },
    ],
    recap: [
      'Warm up with your five sentences, the greeting pairs and your repair phrases. Open with السلام عليكم, then ask permission to record.',
      'Keep it going: ممكن تعيد؟ ببطء من فضلك. كيف نقول … بالعربية؟ A pause is fine, and a mistake is the work.',
      'Say آسف، أخطأت, correct it and go on. Do not stop to write; jot a word and come back after.',
      'Close with شكرا على وقتك, كان حديثا جميلا and المرة الجاية، إن شاء الله, then save the file with the date.',
    ],
    words: [
      { term: 'حديث (ḥadīth)', means: 'a talk, a conversation', say: 'ha-DEETH' },
      { term: 'نقول (naqūl)', means: 'we say', say: 'na-QOOL' },
      { term: 'بالعربية (bil-ʿarabiyya)', means: 'in Arabic', say: 'bil-ʿa-ra-BEE-ya' },
      { term: 'مرة أخرى (marra ukhrā)', means: 'once more', say: 'MAR-ra UKH-raa' },
      { term: 'آسف (āsif)', means: 'sorry (a man)', say: 'AA-sif' },
      { term: 'أخطأت (akhṭaʾt)', means: 'I made a mistake', say: 'akh-ṬAʾT' },
      { term: 'جميل (jamīl)', means: 'beautiful, lovely', say: 'ja-MEEL' },
      { term: 'واضح (wāḍiḥ)', means: 'clear', say: 'WAA-ḍiḥ' },
      { term: 'كلامك (kalāmuk)', means: 'your speech', say: 'ka-LAA-muk' },
      { term: 'ملف (milaff)', means: 'a file', say: 'mi-LAFF' },
    ],
    homework: {
      deed: 'Hold your ten-minute conversation and record it with permission',
      how: '1. Warm up for five minutes with your plan page. 2. Hold the call or the meeting: greet, ask permission to record and say why, then follow your five-stop map for about ten minutes. 3. Use your repair phrases when you need them. 4. Close with thanks and a promise of next time. 5. Stop the recording and save the file with the date in its name. 6. Write down three thoughts while they are fresh. 7. Keep the file private: share it only if your partner clearly says yes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab302-15',
    title: 'Your project, step 3: check and improve your work',
    minutes: 13,
    goals: [
      'Listen back to your recording and write a two-minute transcript',
      'Mark your wins and sort your three biggest errors by kind',
      'Fix them, ask your partner for feedback and record a second take',
    ],
    steps: [
      {
        say: 'You have a recording. Now you become your own teacher. Listening back is the fastest way to improve, and nearly every serious learner does it.',
        board: {
          title: 'ARAB 302 · Lesson 15: Check and improve',
          lines: [
            'Listen · write it down · mark it · fix it',
            'Ask your partner for feedback',
            'Record the weakest part again',
            'Compare the two takes',
          ],
        },
      },
      {
        say: 'First listen, once, all the way through, with no pen. You will hear things you missed live.',
        board: {
          title: 'The first listen',
          lines: [
            'Listen once through without stopping',
            'Notice what felt easy',
            'Notice where you went quiet',
            'Do not judge yet',
          ],
        },
      },
      { say: 'You will hear how many courtesy pairs you used, where you hesitated and which sounds were hard. Notice them. Do not argue with them.' },
      { say: 'Then write a transcript of two minutes. Pick the two minutes with the most speech, and write each line you said, in Arabic or romanization.' },
      {
        say: 'Now mark it. Mark your wins first, then your errors.',
        board: {
          title: 'Mark it three ways',
          lines: [
            'Wins: three things you said well',
            'Errors: your three biggest',
            'Sounds: ق ع ح خ غ',
            'Pairs you forgot to answer',
            'Gender and title slips',
          ],
        },
      },
      { say: 'Mark your wins first, and be specific. “I answered وعليكم السلام without thinking” is a real win, and it shows you what is already automatic.' },
      { say: 'Sort each error. Was it a sound, a word, a courtesy pair, a gender ending or a verb? Sorting tells you what to practice, not just that you slipped.' },
      { say: 'Fix each one in writing. Write the right version, say it aloud five times, and add it to your phrase page. Five times is what moves it into memory.' },
      { phrase: { text: 'هَلْ أَخْطَأْتُ فِي شَيْء؟', say: 'hal akhṭaʾtu fī shayʾ? · hal akh-ṬAʾ-tu fee SHAYʾ', means: 'Did I make a mistake in anything?' } },
      { phrase: { text: 'مَا رَأْيُكَ فِي كَلَامِي؟', say: 'mā raʾyuka fī kalāmī? · maa RAʾ-yu-ka fee ka-LAA-mee', means: 'What is your opinion of my speech?' } },
      { phrase: { text: 'أُرِيدُ أَنْ أُحَسِّنَ نُطْقِي', say: 'urīdu an uḥassina nuṭqī · u-REE-du an u-HAS-si-na NUṬ-qee', means: 'I want to improve my pronunciation' } },
      { phrase: { text: 'شُكْرًا عَلَى مُسَاعَدَتِك', say: 'shukran ʿalā musāʿadatik · SHUK-ran ʿa-LAA mu-SAA-ʿa-da-tik', means: 'Thank you for your help' } },
      { say: 'Ask your partner for one correction and one compliment. Most partners are glad to help, and they hear things that you cannot.' },
      {
        say: 'Then try again. Re-record the weakest two minutes with your fixes in place.',
        board: {
          title: 'Try it again',
          lines: [
            'Pick the weakest two minutes',
            'Re-record them with the fixes',
            'Compare the old take and the new',
            'Keep both files',
          ],
        },
      },
      { say: 'Compare the two takes. Even a small change, a cleaner sound or the right ending, is proof that you improved. Keep it as evidence.' },
      { say: 'Set the next goal. One thing for next month: more vocabulary, a second dialect, or more reading. Write it at the bottom of your page.' },
      {
        check: {
          ask: 'What do you do on the first listen to your recording?',
          replies: ['Stop and fix every error', 'Listen once through with no pen', 'Skip it and mark the date'],
          right: 1,
          why: 'A first listen with no pen shows you the whole picture. Fixing errors one at a time comes after.',
        },
      },
      {
        check: {
          ask: 'You said أنا طالب, but you are a woman. How do you sort that error?',
          replies: ['A sound slip', 'A courtesy pair slip', 'A gender ending slip'],
          right: 2,
          why: 'A woman says أنا طالبة. Missing the ـة is a gender ending slip, so the fix is to practice the feminine forms.',
        },
      },
      {
        check: {
          ask: 'Why record the weakest two minutes again?',
          replies: ['To sound exactly like a native speaker', 'To compare two takes and see real improvement', 'To make the file longer'],
          right: 1,
          why: 'Two takes make improvement visible. It is evidence for you, and for your page.',
        },
      },
      {
        lab: {
          title: 'Samir’s review desk',
          at: 2,
          intro: 'Come to the newsstand. Samir has a mock transcript from another learner. Mark it the way you will mark your own.',
          steps: [
            {
              do: 'Read line one',
              ask: 'A woman says: أنا طالب. How do you sort the slip?',
              replies: ['A gender ending slip', 'A sound slip', 'A courtesy pair slip'],
              right: 0,
              why: 'A woman needs the feminine ـة: أنا طالبة. This is a gender slip.',
            },
            {
              do: 'Read line two',
              ask: 'Her partner says شكرا, and she answers مبروك. How do you sort this?',
              replies: ['A sound slip', 'A courtesy pair slip', 'A gender slip'],
              right: 1,
              why: 'شكرا is answered with عفوا, not مبروك. It is a pair she needs to practice.',
            },
            {
              do: 'Plan the fix',
              ask: 'What is the best way to fix the pair?',
              replies: ['Read it once and move on', 'Write the right pair and say it aloud five times', 'Ignore it'],
              right: 1,
              why: 'Writing it and saying it aloud five times moves a pair into memory.',
            },
            {
              do: 'Choose what to practice first',
              ask: 'She has three errors. Which does she practice first?',
              replies: ['The newest word', 'The smallest error', 'The one that made her hard to understand'],
              right: 2,
              why: 'Start with what blocks understanding. Small slips can wait.',
            },
            { do: 'Compare the takes', see: 'You play her two takes. The second has the right ending and the right pair. “That is what practice looks like,” says Samir. “Small, real and visible.”' },
          ],
          record: 'Write your three errors, each sorted by kind, with the fix beside it.',
          after: 'Now you can mark your own work. That is the skill that keeps improving long after the class is over.',
        },
      },
      { speak: { text: 'هَلْ أَخْطَأْتُ فِي شَيْء؟', say: 'hal akhṭaʾtu fī shayʾ? · hal akh-ṬAʾ-tu fee SHAYʾ', means: 'Did I make a mistake in anything?' } },
      { speak: { text: 'أُرِيدُ أَنْ أُحَسِّنَ نُطْقِي', say: 'urīdu an uḥassina nuṭqī · u-REE-du an u-HAS-si-na NUṬ-qee', means: 'I want to improve my pronunciation' } },
      { speak: { text: 'شُكْرًا عَلَى مُسَاعَدَتِك', say: 'shukran ʿalā musāʿadatik · SHUK-ran ʿa-LAA mu-SAA-ʿa-da-tik', means: 'Thank you for your help' } },
      { translate: { ask: 'Write in Arabic or romanization: “Did I make a mistake?”', accept: [...arabic('هل أخطأت', 'هل أخطأت في شيء'), ...roman('hal akhṭaʾt{u|}', 'hal akhṭaʾt{u|} fī shayʾ', 'hal akhṭaʾt{u|} fi shay')], hint: 'hal + “I made a mistake”' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you for your help.”', accept: [...arabic('شكرا على مساعدتك', 'شكرا على مساعدتكم'), ...roman('shukran ʿalā musāʿadat{ik|ak|ikum|uka}')], hint: 'shukran + “on your help”' } },
      {
        listen: {
          text: 'مَا رَأْيُكَ فِي كَلَامِي؟',
          ask: 'What is the speaker asking?',
          replies: ['What do you think of my speech?', 'Where is the library?', 'How much is it?'],
          right: 0,
          why: 'ما رأيك في كلامي؟ is “what is your opinion of my speech?” It is a good way to ask a partner for feedback.',
        },
      },
      {
        note: {
          prompt: 'Write your three biggest errors, each sorted by kind, with the right version beside it.',
          example: 'Gender: أنا طالبة, not طالب. Pair: شكرا → عفوا. Sound: the ʿayn in عربي.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last lesson: you finish your project, put it on one page and learn to say what you did. Good work today.' },
    ],
    recap: [
      'Listen once through with no pen. Then write a two-minute transcript and mark three wins and three errors.',
      'Sort each error by kind: a sound, a word, a courtesy pair, a gender ending or a verb. Start with the one that blocks understanding.',
      'Fix each in writing, say it aloud five times and ask your partner: هل أخطأت في شيء؟ and ما رأيك في كلامي؟',
      'Re-record the weakest two minutes, compare the two takes and keep both files as evidence of progress.',
    ],
    words: [
      { term: 'خطأ (khaṭaʾ)', means: 'a mistake', say: 'KHA-ṭaʾ' },
      { term: 'أخطأت (akhṭaʾt)', means: 'I made a mistake', say: 'akh-ṬAʾT' },
      { term: 'رأي (raʾy)', means: 'an opinion', say: 'RAʾY' },
      { term: 'كلام (kalām)', means: 'speech, talk', say: 'ka-LAAM' },
      { term: 'نطق (nuṭq)', means: 'pronunciation', say: 'NUṬQ' },
      { term: 'أحسن (uḥassin)', means: 'I improve', say: 'u-HAS-sin' },
      { term: 'نصيحة (naṣīḥa)', means: 'a piece of advice', say: 'na-SEE-ḥa' },
      { term: 'مساعدة (musāʿada)', means: 'help', say: 'mu-SAA-ʿa-da' },
      { term: 'صحيح (ṣaḥīḥ)', means: 'correct, right', say: 'sa-HEEH' },
      { term: 'تسجيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
    ],
    homework: {
      deed: 'Check your recording, fix three errors and record a second take',
      how: '1. Listen to your recording once through with no pen. 2. Write a transcript of the best two minutes. 3. Mark three wins and your three biggest errors, and sort each by kind. 4. Write the right version of each and say it aloud five times. 5. Ask your partner for one correction and one compliment. 6. Re-record the weakest two minutes with the fixes, and keep both files.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab302-16',
    title: 'Your project, step 4: finish it and show it',
    minutes: 13,
    goals: [
      'Put your project on one portfolio page, with your partner protected',
      'Write an honest résumé line and a thirty-second interview answer',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson. You made a plan, held a real conversation, checked it and retook it. Today you turn it into something you can show.',
        board: {
          title: 'ARAB 302 · Lesson 16: Finish and show',
          lines: [
            'A one-page portfolio sheet',
            'An honest résumé line',
            'An interview answer in thirty seconds',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Start with the page. One sheet is enough, and it should answer every question a reader has at a glance.',
        board: {
          title: 'Your portfolio page',
          lines: [
            'Title, date, your dialect, your partner (first name)',
            'What you did, in two sentences',
            'Three phrases you now own',
            'Your recording or transcript (with consent)',
            'One mistake you fixed; your next goal',
          ],
        },
      },
      { say: 'Keep it to one sheet. Teachers and employers skim. Use plain headings, and put your strongest fact, a real ten-minute conversation, near the top.' },
      { say: 'Protect your partner. Use a first name only, share the recording only if they agreed to that, and never post their voice or face without a clear yes.' },
      {
        say: 'Now the résumé line. It should say what you did, not just how you feel about it.',
        board: {
          title: 'A résumé line',
          lines: [
            'Arabic, learner level (Egyptian conversation; fuṣḥā reading)',
            'Held a recorded 10-minute conversation with a native speaker',
            'Wrote and corrected a transcript; fixed three errors',
            'Say what you did, never just “fluent”',
          ],
        },
      },
      { say: 'Never write “fluent” unless a test or a native speaker agrees. U.S. schools often use ACTFL’s scale: Novice, Intermediate, Advanced, Superior.' },
      { say: 'A formal test, the ACTFL Oral Proficiency Interview, exists and costs money. You do not need it for a first résumé line. Your project is evidence.' },
      {
        say: 'Now the interview question every learner gets: “Tell me about your Arabic.” Build the answer in three parts.',
        board: {
          title: 'Tell me about your Arabic',
          lines: [
            'What you study: fuṣḥā and one dialect',
            'What you did: a real recorded conversation',
            'What you learned: you reviewed it, fixed errors',
            'Thirty seconds, and no apology',
          ],
        },
      },
      { phrase: { text: 'أَتَعَلَّمُ العَرَبِيَّةَ مُنْذُ سَنَة', say: 'ataʿallamu l-ʿarabiyya mundhu sana · a-ta-ʿAL-la-mul-ʿa-ra-BEE-ya MUN-dhu SA-na', means: 'I have been learning Arabic for a year' } },
      { phrase: { text: 'أَسْتَطِيعُ أَنْ أَتَحَدَّثَ عَشْرَ دَقَائِق', say: 'astaṭīʿu an ataḥaddatha ʿashra daqāʾiq · as-ta-ṬEE-ʿu an a-ta-HAD-da-tha ʿASH-ra da-QAA-ʾiq', means: 'I can talk for ten minutes' } },
      { phrase: { text: 'أُرِيدُ أَنْ أَتَعَلَّمَ أَكْثَر', say: 'urīdu an ataʿallama akthar · u-REE-du an a-ta-ʿAL-la-ma AK-thar', means: 'I want to learn more' } },
      { phrase: { text: 'شُكْرًا عَلَى وَقْتِكُم', say: 'shukran ʿalā waqtikum · SHUK-ran ʿa-LAA WAQ-ti-kum', means: 'Thank you for your time (formal, to several)' } },
      { say: 'Practice the answer aloud until it takes thirty seconds. Then add one sentence in Arabic, like أتعلم العربية منذ سنة. It shows what you can really do.' },
      { say: 'What next? Keep a weekly conversation going, even fifteen minutes. Regular practice beats long, rare sessions, and a steady partner beats any app.' },
      { say: 'Add reading. Read a news story in fuṣḥā for ten minutes a day, as in ARAB 301, and watch shows in your dialect. Revisit your page every three months.' },
      { say: 'You started this series with a first greeting, and you finish with a real voice in Arabic. That is ARAB 302, the end of the series. Well done.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Fluent in Arabic', 'Held a recorded 10-minute conversation in Egyptian Arabic and reviewed it', 'Knows some Arabic words'],
          right: 1,
          why: 'It says exactly what you did, and a reader can picture it. “Fluent” is a claim that others will test.',
        },
      },
      {
        check: {
          ask: 'Your partner agreed to the call. Can you post the recording online?',
          replies: ['Yes, it is your project', 'Never, to anyone, for any reason', 'Only if they clearly agreed to that'],
          right: 2,
          why: 'Agreeing to a recording is not agreeing to sharing it. Ask separately, and share only after a clear yes.',
        },
      },
      {
        check: {
          ask: 'What does a good answer to “Tell me about your Arabic” contain?',
          replies: ['A claim of fluency', 'What you studied, what you did and what you learned', 'An apology for your accent'],
          right: 1,
          why: 'Studied, did, learned: three short parts in thirty seconds. No claim to defend, and no apology.',
        },
      },
      {
        lab: {
          title: 'The portfolio table',
          at: 0,
          intro: 'Come to the demonstration table. Your sheet is laid out, with a pen, a stamp and a stack of blank résumés. Finish the project here.',
          steps: [
            {
              do: 'Order the page',
              ask: 'What goes at the top of the page?',
              replies: ['A list of apologies', 'Your strongest fact: a real ten-minute conversation', 'Your age'],
              right: 1,
              why: 'Lead with what is most impressive and true. A real ten-minute conversation is that.',
            },
            {
              do: 'Name your partner',
              ask: 'How do you name your partner on the page?',
              replies: ['Full name and city', 'First name only', 'Not at all, not even a first name'],
              right: 1,
              why: 'A first name respects their privacy and still makes the page real.',
            },
            {
              do: 'Open the interview answer',
              ask: 'An interviewer says: “Tell me about your Arabic.” Which start is best?',
              replies: ['“I am fluent.”', '“I know a little.”', '“I study fuṣḥā and the Egyptian dialect, and I held a real recorded conversation.”'],
              right: 2,
              why: 'It is specific and true, and it tells the interviewer what you did. Neither “fluent” nor “a little” does that.',
            },
            { do: 'Add the résumé line', see: 'You write: Arabic, learner level (Egyptian dialect conversation). Held a recorded 10-minute conversation, wrote a transcript and fixed three errors. “Specific,” says the professor. “That is a line a reader remembers.”' },
            { do: 'Sign the page', see: 'You date the page, add your name and step back. One sheet, true and clear. “Now you can say it out loud,” says the professor, “and show it.”' },
          ],
          record: 'Write your thirty-second interview answer in three parts: what you study, what you did and what you learned.',
          after: 'The project is finished, and it is yours to keep. Show it, and keep going.',
        },
      },
      { speak: { text: 'أَتَعَلَّمُ العَرَبِيَّةَ مُنْذُ سَنَة', say: 'ataʿallamu l-ʿarabiyya mundhu sana · a-ta-ʿAL-la-mul-ʿa-ra-BEE-ya MUN-dhu SA-na', means: 'I have been learning Arabic for a year' } },
      { speak: { text: 'أَسْتَطِيعُ أَنْ أَتَحَدَّثَ عَشْرَ دَقَائِق', say: 'astaṭīʿu an ataḥaddatha ʿashra daqāʾiq · as-ta-ṬEE-ʿu an a-ta-HAD-da-tha ʿASH-ra da-QAA-ʾiq', means: 'I can talk for ten minutes' } },
      { speak: { text: 'أُرِيدُ أَنْ أَتَعَلَّمَ أَكْثَر', say: 'urīdu an ataʿallama akthar · u-REE-du an a-ta-ʿAL-la-ma AK-thar', means: 'I want to learn more' } },
      { translate: { ask: 'Write in Arabic or romanization: “I have been learning Arabic for a year.”', accept: [...arabic('أتعلم العربية منذ سنة', 'أدرس العربية منذ سنة'), ...roman('{ataʿallam|adrus} {a|}l-ʿarabiyya mun{dh|d|z}u sana', '{ataʿallam|adrus} {a|}l-ʿarabiyya mun{dh|d|z} sana')], hint: 'ataʿallam + “the Arabic” + mundhu + “a year”' } },
      { translate: { ask: 'Write in Arabic or romanization: “I want to learn more.”', accept: [...arabic('أريد أن أتعلم أكثر', 'أريد أن أتعلم المزيد'), ...roman('urīd an ataʿallam ak{th|t|s}ar', 'urīd an ataʿallam al-mazīd')], hint: 'urīd an + “I learn” + “more”' } },
      {
        listen: {
          text: 'أَسْتَطِيعُ أَنْ أَتَحَدَّثَ عَشْرَ دَقَائِق',
          ask: 'What can the speaker do?',
          replies: ['Talk for ten minutes', 'Read for ten hours', 'Cook for ten people'],
          right: 0,
          why: 'أستطيع أن أتحدث عشر دقائق is “I can talk for ten minutes.” It is a plain, true claim.',
        },
      },
      {
        note: {
          prompt: 'Write your thirty-second interview answer in three parts: what you study, what you did and what you learned.',
          example: 'I study fuṣḥā and the Egyptian dialect. I held a real recorded ten-minute conversation. I reviewed it and fixed three errors.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of ARAB 302. Go and use your Arabic with real people, because the coffee is always on. Well done.' },
    ],
    recap: [
      'One portfolio page: title, dialect, partner’s first name, what you did, three phrases, a recording with consent, a fixed mistake, a next goal.',
      'A résumé line says what you did (a recorded 10-minute conversation, a transcript, three fixes). Never write “fluent” unless it would be tested.',
      'Answer “Tell me about your Arabic” in thirty seconds: what you study, what you did, what you learned.',
      'Keep going: a weekly conversation, ten minutes of news in fuṣḥā a day, and a review of your page every three months.',
    ],
    words: [
      { term: 'ملف (milaff)', means: 'a portfolio, a file', say: 'mi-LAFF' },
      { term: 'خبرة (khibra)', means: 'experience', say: 'KHIB-ra' },
      { term: 'سيرة ذاتية (sīra dhātiyya)', means: 'résumé, CV', say: 'SEE-ra dhaa-TEE-ya' },
      { term: 'مقابلة (muqābala)', means: 'an interview, a meeting', say: 'mu-QAA-ba-la' },
      { term: 'أستطيع (astaṭīʿ)', means: 'I can', say: 'as-ta-ṬEEʿ' },
      { term: 'أتحدث (ataḥaddath)', means: 'I speak, I talk', say: 'a-ta-HAD-dath' },
      { term: 'أكثر (akthar)', means: 'more', say: 'AK-thar' },
      { term: 'منذ (mundhu)', means: 'for, since', say: 'MUN-dhu' },
      { term: 'سنة (sana)', means: 'a year', say: 'SA-na' },
      { term: 'دقائق (daqāʾiq)', means: 'minutes', say: 'da-QAA-ʾiq' },
    ],
    homework: {
      deed: 'Finish your portfolio page, résumé line and interview answer',
      how: '1. Make your one-page portfolio sheet: title, date, dialect, your partner’s first name, what you did, three phrases, a fixed mistake and your next goal. 2. Add your transcript or recording only if your partner agreed. 3. Write one honest résumé line. 4. Write and say aloud a thirty-second answer to “Tell me about your Arabic.” 5. Show or send the page to a teacher, a friend or your partner, and save a copy.',
      link: 'https://www.actfl.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A Moroccan, an Egyptian and a Saudi read the same newspaper aloud and all understand it. Which Arabic is it written in?',
    replies: ['Egyptian dialect', 'Fuṣḥā, formal Arabic', 'The Gulf dialect', 'Moroccan Darija'],
    right: 1,
    why: 'Newspapers are written in fuṣḥā, which is nearly the same in every Arab country. The dialects are spoken, and differ from region to region.',
  },
  {
    ask: 'In a café you hear a man say بدّي قهوة. Where is he most likely from?',
    replies: ['Egypt', 'Morocco', 'The Levant, such as Syria or Lebanon', 'Kuwait'],
    right: 2,
    why: 'بدّي is the Levantine “I want.” An Egyptian says عايز, a Moroccan بغيت, and a speaker from the Gulf أبغى.',
  },
  {
    ask: 'You meet a senior professor in Cairo and want to ask politely where he is from. Which word gives the polite “you”?',
    replies: ['حضرتك', 'عايز', 'بدّك', 'أنت'],
    right: 0,
    why: 'حضرتك, “your presence,” is the polite “you” for someone older or senior, common in Egypt and the Levant. أنت is correct but plain, عايز is “I want,” and بدّك is “you want.”',
  },
  {
    ask: 'A Cairo speaker says ahwa and a Gulf speaker says gahwa, but both write قهوة. What does that show?',
    replies: ['One of them spells it wrong', 'Cairo and the Gulf use different words for coffee', 'Only the Gulf speaker is correct', 'The letter ق is pronounced differently in each dialect'],
    right: 3,
    why: 'The spelling is shared, and the sound of ق is not: q in formal Arabic, a catch in the throat in Cairo, and a hard g in the Gulf.',
  },
  {
    ask: 'Someone says صباح الخير. Which reply matches?',
    replies: ['عفوا', 'صباح النور', 'مساء النور', 'تفضل'],
    right: 1,
    why: 'The answer swaps good for light: صباح النور. مساء النور answers an evening greeting, عفوا answers thanks, and تفضل offers something.',
  },
  {
    ask: 'A friend asks if you will come on Friday, and you hope to. Which reply is natural?',
    replies: ['إن شاء الله', 'ما شاء الله', 'مبروك', 'عفوا'],
    right: 0,
    why: 'إن شاء الله, “God willing,” goes with the future. ما شاء الله praises what is already here, مبروك congratulates, and عفوا answers thanks.',
  },
  {
    ask: 'You greet Dr. Leila, a physician you have just met. Which is built correctly?',
    replies: ['يا الدكتورة ليلى', 'يا ليلى', 'دكتورة يا ليلى', 'يا دكتورة ليلى'],
    right: 3,
    why: 'يا comes first, the title drops its ال, and the first name follows: يا دكتورة ليلى. A bare يا ليلى is too familiar, and يا الدكتورة has an ال it cannot keep.',
  },
  {
    ask: 'Samir introduces a woman as أم خليل. What does the name tell you?',
    replies: ['Her first name is Umm', 'She is Khalil’s mother', 'She is Khalil’s teacher', 'She is Khalil’s sister'],
    right: 1,
    why: 'أم means “mother of.” Umm Khalil is a mother called by her son’s name, which is a warm, respectful way to address her.',
  },
  {
    ask: 'Your host lifts the coffee pot to refill your empty cup, and you have had enough. What is the gentle signal?',
    replies: ['Tilt the cup gently from side to side', 'Hold the cup out', 'Leave the cup on the tray and say nothing', 'Turn away'],
    right: 0,
    why: 'Tilting the cup from side to side is the traditional sign for “enough.” Without a signal the host keeps pouring, because stopping would be ungenerous.',
  },
  {
    ask: 'Your host offers you sweets for the third time and you are full. Which reply is gracious?',
    replies: ['لا، لا أريد', 'مبروك', 'شكرا، والله شبعان, with a hand on your chest', 'ما شاء الله'],
    right: 2,
    why: 'Thank warmly and say you are truly full: شكرا، والله شبعان. A hand on your chest shows that this is thanks, not rejection. لا alone sounds cold.',
  },
  {
    ask: 'A message reads: دلوقتي مش فاضي. Which dialect is it most likely written in?',
    replies: ['Gulf', 'Levantine', 'Moroccan', 'Egyptian'],
    right: 3,
    why: 'دلوقتي, “now,” and مش, “not,” are Egyptian. The Gulf says الحين and مو, the Levant هلّق, and Morocco دابا.',
  },
  {
    ask: 'A coworker tells you quietly that her father has died. Which is the fitting thing to say?',
    replies: ['مبروك', 'ما شاء الله', 'البقاء لله', 'إن شاء الله'],
    right: 2,
    why: 'البقاء لله is the condolence formula, and الله يرحمه wishes mercy on him. مبروك would hurt, and the other two do not fit.',
  },
  {
    ask: 'In your recording you, a woman, said أنا طالب. How do you sort that error when you check your work?',
    replies: ['A sound slip', 'A gender ending slip', 'A courtesy pair slip', 'A vocabulary slip'],
    right: 1,
    why: 'A woman says أنا طالبة. The missing ـة is a gender ending slip, so you practice the feminine forms.',
  },
  {
    ask: 'Your host insists for the third time on paying the bill. What is the gracious thing to do?',
    replies: ['Accept warmly and promise المرة الجاية عليّ', 'Refuse a fourth time', 'Pay in secret', 'Leave without thanking him'],
    right: 0,
    why: 'After two or three offers, accept with thanks and promise to pay next time. Arguing on is rude, and paying in secret shames him.',
  },
  {
    ask: 'At a front desk you write the name Mohammed. The man’s ID reads Muhammad. What is the safest rule?',
    replies: ['Use the spelling you know best', 'Shorten it to the first name', 'Guess from his accent', 'Ask him, and copy his ID card'],
    right: 3,
    why: 'An Arabic name has several correct English spellings. Ask him and match his ID, so his records agree.',
  },
  {
    ask: 'A client in Cairo is offered a meeting on Friday. What should you do?',
    replies: ['Book it, Friday is a normal workday', 'Ask whether Friday works, since it is a rest day', 'Choose Friday midnight', 'Assume it is fine'],
    right: 1,
    why: 'Friday is a rest day in Egypt and most Arab countries, often with Saturday too. Ask which days she works before you set a date.',
  },
  {
    ask: 'A visitor from Dubai arrives for a first meeting. What should come first?',
    replies: ['The price list', 'The contract', 'A few minutes of coffee and talk about the trip', 'A tour of the building'],
    right: 2,
    why: 'Business follows friendship. Coffee and a question like كيف كانت الرحلة؟ are part of the meeting, not a delay.',
  },
  {
    ask: 'A patient needs her medication instructions explained in Arabic. Who should interpret?',
    replies: ['A trained interpreter', 'You, with your class Arabic', 'Her young child', 'A translation app'],
    right: 0,
    why: 'Medical information needs a trained interpreter. A learner or an app can make a dangerous mistake, and a child should not carry that weight.',
  },
  {
    ask: 'Before you record a conversation with your Arabic partner, what do you do?',
    replies: ['Record quietly and ask later', 'Ask permission first, and keep the file private', 'Post it online first', 'Ask them to sign a contract'],
    right: 1,
    why: 'Always ask first: هل تسمح لي أن أسجل؟ Keep the file private unless your partner clearly agrees to share it.',
  },
  {
    ask: 'Which résumé line is honest and specific about your Arabic?',
    replies: ['Fluent in Arabic', 'Knows Arabic well', 'Speaks every dialect', 'Held a recorded 10-minute conversation in Levantine Arabic and reviewed it'],
    right: 3,
    why: 'It says what you did, and a reader can picture it. “Fluent,” “well” and “every dialect” are claims that others can test and doubt.',
  },
];
