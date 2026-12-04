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
];
