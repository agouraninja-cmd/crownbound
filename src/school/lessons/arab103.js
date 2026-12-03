// ARAB 103 — Getting Things Done in Arabic. Professor Rania Sabbagh, the Alif
// Room in the Jasmine Court. The third Arabic class: the present tense (the
// front letter says who: أ I, ن we, ي he, ت you or she; أُرِيد, أَشْرَب, آكُل,
// أَدْرُس), the digits ٠–٩ and the numbers to ten, the tens and a hundred,
// counting dinars; ordering and asking prices (مِنْ فَضْلِكَ, بِكَمْ هَذَا؟);
// having with عِنْد, yes/no questions with هَلْ, asking politely with مُمْكِن.
// Modern Standard Arabic, as in ARAB 101–102, said the way people speak it:
// the short case endings at the ends of words are left off (pausal form):
// ashrab, not ashrabu. Romanization: ā ī ū long vowels, ḥ ṣ ḍ ṭ ẓ the throat
// and heavy letters, ʿ the ʿayn, ’ the hamza. The shape of a lesson is in
// ./index.js.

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
// the same Arabic with ة typed as ه, as many keyboards and learners do
const arabic = (...texts) => [...new Set(texts.flatMap((t) => [t, t.replace(/ة/g, 'ه')]))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab103-1',
    title: 'I want, I drink, I eat: the present tense',
    minutes: 13,
    goals: [
      'Say what you want, drink, eat and study with أُرِيد, أَشْرَب, آكُل and أَدْرُس',
      'Change the front letter of a verb to say I, we, he, she and you',
      'Add “every day” and the thing you drink or eat to make real sentences',
    ],
    steps: [
      {
        say: 'مَرْحَبًا, and welcome back. Until now you have named things and people. Today you start to do things: want, drink, eat, study.',
        board: {
          title: 'ARAB 103 · The present tense',
          lines: [
            'أُرِيد   urīd — I want',
            'أَشْرَب   ashrab — I drink',
            'آكُل   ākul — I eat',
            'أَدْرُس   adrus — I study',
          ],
        },
      },
      { say: 'Arabic does not say “I am drinking” and “I drink” differently. One verb covers both, and the context tells you which. Short and handy.' },
      { phrase: { text: 'أُرِيد قَهْوَة', say: 'urīd qahwa · oo-REED QAH-wa', means: 'I want coffee' } },
      {
        say: 'Here is the big idea. The verb keeps the same stem, here ش ر ب. Only the front letter changes, and that letter tells you who is doing it.',
        board: {
          title: 'The front letter says who',
          lines: [
            'أَشْرَب   ashrab    — I drink',
            'نَشْرَب   nashrab   — we drink',
            'يَشْرَب   yashrab   — he drinks',
            'تَشْرَب   tashrab   — you drink (to a man) · she drinks',
          ],
        },
      },
      { say: 'Notice that تَشْرَب is both “you” and “she.” In real life you never mix them up: a man across the table is you, a woman you are talking about is she.' },
      {
        say: 'You can add the little pronoun if you like, for clarity or emphasis. A woman you speak to gets an ending: ـِين.',
        board: {
          title: 'With the pronouns',
          lines: [
            'أَنَا أَشْرَب · نَحْنُ نَشْرَب',
            'أَنْتَ تَشْرَب   you, a man',
            'أَنْتِ تَشْرَبِين   you, a woman (ending ـِين)',
            'هُوَ يَشْرَب · هِيَ تَشْرَب',
          ],
        },
      },
      { phrase: { text: 'أَنَا أَشْرَب مَاء', say: 'anā ashrab māʾ · a-NAA ASH-rab MAA-ʾ', means: 'I drink water' } },
      { speak: { text: 'أَشْرَب شَاي', say: 'ashrab shāy · ASH-rab SHAAY', means: 'I drink tea' } },
      { say: 'In books you will see a small ـُ on the end of verbs: أَشْرَبُ. People leave it off when they talk, so that is how I say it, and how I write it here.' },
      {
        check: {
          ask: 'You are describing your sister: “she drinks tea.” Which verb do you need?',
          replies: ['أَشْرَب', 'يَشْرَب', 'تَشْرَب', 'نَشْرَب'],
          right: 2,
          why: 'She takes the ت, as “you” does: tashrab. أ is I, ي is he, and ن is we.',
        },
      },
      {
        say: 'Three more verbs, I-form first. They all work the same way, with one oddity: “I eat” is آكُل, not أَأْكُل. Two hamzas in a row melt into a single آ.',
        board: {
          title: 'Eat · study · want',
          lines: [
            'آكُل ākul I eat   نَأْكُل na’kul we eat',
            'يَأْكُل ya’kul he eats · تَأْكُل ta’kul she eats',
            'أَدْرُس adrus I study   يَدْرُس yadrus he studies',
            'أُرِيد urīd I want   نُرِيد nurīd we want',
          ],
        },
      },
      { say: 'Only the I-form of “eat” is odd. Everyone else is regular, so learn ākul by heart and the rest takes care of itself.' },
      { say: 'To say you do not, put لَا in front of the verb. Nothing else changes: لَا أَشْرَب قَهْوَة means “I do not drink coffee.”' },
      { phrase: { text: 'لَا أَشْرَب قَهْوَة', say: 'lā ashrab qahwa · LAA ASH-rab QAH-wa', means: 'I do not drink coffee' } },
      { speak: { text: 'آكُل خُبْز', say: 'ākul khubz · AA-kul KHUBZ', means: 'I eat bread' } },
      { say: 'To say how often, add كُلّ يَوْم, every day. You know يَوْم, day, from last time. The verb comes first, then the thing, then when.' },
      { phrase: { text: 'أَدْرُس الْعَرَبِيَّة كُلّ يَوْم', say: 'adrus al-ʿarabiyya kull yawm · AD-rus al-ʿa-ra-BEE-ya kull YOWM', means: 'I study Arabic every day' } },
      { say: 'One more question before the stall. مَاذَا is “what.” مَاذَا تُرِيد؟ is “What do you want?” and you answer with أُرِيد and the thing.' },
      { phrase: { text: 'مَاذَا تُرِيد؟', say: 'mādhā turīd · MAA-dha tu-REED', means: 'What do you want?' } },
      { speak: { text: 'أَدْرُس الْعَرَبِيَّة', say: 'adrus al-ʿarabiyya · AD-rus al-ʿa-ra-BEE-ya', means: 'I study Arabic' } },
      {
        lab: {
          title: 'Verbs at the spice stall',
          at: 2,
          intro: 'Come over to the spice stall. Abu Karim talks about what he eats and drinks all day. Listen for the front letters.',
          steps: [
            { do: 'Smell the coffee beans', see: 'Abu Karim grinds a few beans in a brass mortar. “قَهْوَة!” he says. “أَنَا أَشْرَب قَهْوَة كُلّ يَوْم.” I drink coffee every day: أ for I.' },
            {
              do: 'Watch him taste a date',
              ask: 'He bites a date and says: “آكُل تَمْر.” What did he just do?',
              replies: ['Said that he eats dates', 'Said that he drinks tea', 'Asked what you want'],
              right: 0,
              why: 'ākul is “I eat” and tamr is dates. The odd آ is the I-form of “eat,” as you just learned.',
            },
            {
              do: 'Hear his question for you',
              ask: 'He turns to you: “وَأَنْتَ؟ مَاذَا تُرِيد؟” What is he asking?',
              replies: ['What do you want?', 'Where do you live?', 'How much is it?'],
              right: 0,
              why: 'Mādhā is “what,” and turīd is “you want,” with the ت for you. He is waiting for your order.',
            },
            {
              do: 'Answer him',
              ask: 'You would like some tea. What do you say?',
              replies: ['أُرِيد شَاي', 'تُرِيد شَاي', 'نُرِيد شَاي'],
              right: 0,
              why: 'You speak about yourself, so you need the أ: urīd. تُرِيد would ask him, and نُرِيد is “we want.”',
            },
          ],
          record: 'Write three sentences about what you eat and drink on a normal day, in Arabic or in romanization.',
          after: 'Abu Karim nods with approval. Four verbs and a whole conversation: that is a real start.',
        },
      },
      {
        listen: {
          text: 'نَحْنُ نَشْرَب شَاي',
          ask: 'You hear this at the next table. Who is drinking tea?',
          replies: ['I am', 'We are', 'He is'],
          right: 1,
          why: 'The ن at the front of nashrab means we. Naḥnu, “we,” says it again before the verb.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I drink water.”', accept: [...arabic('أشرب ماء', 'أنا أشرب ماء'), ...roman('{ana |}ashrab māʾ')], hint: 'ashrab + water' } },
      { translate: { ask: 'Write in Arabic or romanization: “I eat bread every day.”', accept: [...arabic('آكل خبز كل يوم', 'أنا آكل خبز كل يوم', 'آكل خبزا كل يوم'), ...roman('{ana |}ākul {khubz|khobz|khubs} {kull|kul}{a|u|} {yawm|yom|yaum}')], hint: 'ākul … kull yawm' } },
      {
        check: {
          ask: 'Your friend (a woman) says: “أَنْتِ تَشْرَبِين قَهْوَة؟” What does the ending ـِين tell you?',
          replies: ['She is talking about someone else', 'She means “we”', 'She is speaking to a woman: you', 'The verb is in the past'],
          right: 2,
          why: 'Tashrabīn is “you drink,” said to a woman. The ـِين ending marks a woman as the one spoken to.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how does an Arabic verb tell you who is doing it, and what is the one odd verb we met?',
          look: ['front', 'letter', 'أ', 'ن', 'ي', 'ت', 'آكُل'],
          model: 'The stem stays the same and the front letter changes: أ for I, ن for we, ي for he, ت for you or she. The odd one is ākul, I eat, where two hamzas join into آ.',
        },
      },
      { say: 'Next time: the numbers, and the digits ٠١٢٣٤٥٦٧٨٩. You cannot pay for your coffee without them. Good work today.' },
    ],
    recap: [
      'A present-tense verb keeps its stem; the front letter says who: أ I, ن we, ي he, ت you or she.',
      'A woman spoken to gets an ending: أَنْتِ تَشْرَبِين. Pronouns like أَنَا and نَحْنُ are optional.',
      'Four verbs: أُرِيد I want, أَشْرَب I drink, آكُل I eat, أَدْرُس I study. Only ākul is odd.',
      'The verb comes first, then the thing, then when: أَشْرَب قَهْوَة كُلّ يَوْم.',
    ],
    words: [
      { term: 'أُرِيد (urīd)', means: 'I want', say: 'oo-REED' },
      { term: 'أَشْرَب (ashrab)', means: 'I drink', say: 'ASH-rab' },
      { term: 'آكُل (ākul)', means: 'I eat', say: 'AA-kul' },
      { term: 'أَدْرُس (adrus)', means: 'I study', say: 'AD-rus' },
      { term: 'قَهْوَة (qahwa)', means: 'coffee', say: 'QAH-wa' },
      { term: 'شَاي (shāy)', means: 'tea', say: 'SHAAY' },
      { term: 'مَاء (māʾ)', means: 'water', say: 'MAA-ʾ' },
      { term: 'خُبْز (khubz)', means: 'bread', say: 'KHUBZ' },
      { term: 'تَمْر (tamr)', means: 'dates (the fruit)', say: 'TAMR' },
      { term: 'نَحْنُ (naḥnu)', means: 'we', say: 'NAH-noo (breathy h)' },
      { term: 'مَاذَا (mādhā)', means: 'what', say: 'MAA-dha' },
      { term: 'كُلّ يَوْم (kull yawm)', means: 'every day', say: 'kull YOWM' },
    ],
    homework: {
      deed: 'Say what you eat and drink in Arabic, out loud, all day',
      how: 'Write five sentences about your own day with أُرِيد, أَشْرَب, آكُل and أَدْرُس. Then, for one whole day, each time you eat or drink something, say it in Arabic: آكُل خُبْز, أَشْرَب مَاء. Tick it off at eight.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab103-2',
    title: 'Numbers and the digits ٠١٢٣٤٥٦٧٨٩',
    minutes: 13,
    goals: [
      'Read and write the digits ٠ to ٩',
      'Count from zero to ten and say twenty, fifty and a hundred',
      'Read a price such as ٥ دنانير and say it aloud',
    ],
    steps: [
      {
        say: 'Every market runs on numbers, so let us meet them. Arabic has its own digits, and you can learn all ten in one sitting.',
        board: {
          title: 'ARAB 103 · The digits',
          lines: [
            '٠   ١   ٢   ٣   ٤   ٥   ٦   ٧   ٨   ٩',
            '0   1   2   3   4   5   6   7   8   9',
            'Words run right to left.',
            'Numbers run left to right: ١٢٣ is one-two-three.',
          ],
        },
      },
      { say: 'The numbers we use in English reached Europe through the Arabic-speaking world, and began in India. These digits are their close cousins.' },
      {
        say: 'Most digits you will learn by sight. A few are traps, because they look like our digits but mean something else. Look at these carefully.',
        board: {
          title: 'Look-alikes: be careful',
          lines: [
            '٠   is a dot: zero',
            '٥   looks like our 0, but it is FIVE',
            '٦   looks like our 7, but it is SIX',
            '٧   is a V (seven), and ٨ is an upside-down V (eight)',
            '١  and  ٩  look like our 1 and 9',
          ],
        },
      },
      { say: 'One note. Many countries use these digits, but much of North Africa uses the same 0 to 9 as English. Check what is on the sign in front of you.' },
      {
        check: {
          ask: 'A price tag says ٧٥. Which number is it?',
          replies: ['57', '75', '7.5', '705'],
          right: 1,
          why: 'Numbers read from the left: ٧ is seven and ٥ is five, so seventy-five. Only the words run from the right.',
        },
      },
      {
        say: 'Now the words, one to five. You say them as a list, and you will hear them in every shop.',
        board: {
          title: 'Zero to five',
          lines: [
            '٠  صِفْر  ṣifr',
            '١  وَاحِد  wāḥid',
            '٢  اِثْنَان  ithnān',
            '٣  ثَلَاثَة  thalātha',
            '٤  أَرْبَعَة  arbaʿa     ٥  خَمْسَة  khamsa',
          ],
        },
      },
      { phrase: { text: 'وَاحِد، اِثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة', say: 'WAA-hid, ith-NAAN, tha-LAA-tha, AR-ba-ʿa, KHAM-sa', means: 'one, two, three, four, five' } },
      {
        say: 'Six to ten. The ث of thalātha is the th of “think.” The ع of ʿashara is the throat sound from ARAB 101: say it from deep down.',
        board: {
          title: 'Six to ten',
          lines: [
            '٦  سِتَّة  sitta',
            '٧  سَبْعَة  sabʿa',
            '٨  ثَمَانِيَة  thamāniya',
            '٩  تِسْعَة  tisʿa',
            '١٠  عَشَرَة  ʿashara',
          ],
        },
      },
      { phrase: { text: 'سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة', say: 'SIT-ta, SAB-ʿa, tha-MAA-ni-ya, TIS-ʿa, ʿA-sha-ra', means: 'six, seven, eight, nine, ten' } },
      { speak: { text: 'وَاحِد، اِثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة', say: 'WAA-hid, ith-NAAN, tha-LAA-tha, AR-ba-ʿa, KHAM-sa', means: 'count one to five aloud' } },
      { speak: { text: 'سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة', say: 'SIT-ta, SAB-ʿa, tha-MAA-ni-ya, TIS-ʿa, ʿA-sha-ra', means: 'count six to ten aloud' } },
      {
        say: 'Bigger numbers. The tens end in ـُون (you will also hear ـِين; same number). A hundred is مِئَة. For 25, Arabic says the units first: five and twenty.',
        board: {
          title: 'Tens, a hundred, and 25',
          lines: [
            '٢٠  عِشْرُون  ʿishrūn',
            '٣٠  ثَلَاثُون  thalāthūn     ٥٠  خَمْسُون  khamsūn',
            '١٠٠  مِئَة  miʾa',
            '٢٥  خَمْسَة وَعِشْرُون  khamsa wa-ʿishrūn',
            '(five and twenty: units first, joined by وَ, “and”)',
          ],
        },
      },
      { speak: { text: 'خَمْسَة وَعِشْرُون', say: 'KHAM-sa wa-ʿish-ROON', means: 'twenty-five' } },
      {
        say: 'Prices now. With three to ten, the thing counted is plural: ثَلَاثَة دَنَانِير, three dinars. One and two are special: one dinar, two dinars.',
        board: {
          title: 'Counting dinars',
          lines: [
            '١  دِينَار وَاحِد   one dinar',
            '٢  دِينَارَان   two dinars (its own ending)',
            '٣  ثَلَاثَة دَنَانِير   (plural: دَنَانِير)',
            '١٠  عَشَرَة دَنَانِير',
          ],
        },
      },
      { say: 'The dinar is the money of Jordan, Kuwait, Iraq and some other countries. Others use the riyal or the dirham. The numbers work the same.' },
      { phrase: { text: 'ثَلَاثَة دَنَانِير', say: 'thalātha danānīr · tha-LAA-tha da-naa-NEER', means: 'three dinars' } },
      { phrase: { text: 'دِينَار وَاحِد، دِينَارَان', say: 'dīnār wāḥid, dīnārān · dee-NAAR WAA-hid, dee-naa-RAAN', means: 'one dinar, two dinars' } },
      { say: 'Phone numbers are often read a digit at a time, as in English. And صِفْر, zero, is the very word English borrowed for “zero” and “cipher.”' },
      { say: 'Practice by reading everything with digits: a price, a bus number, a page. Your eye learns ٥ and ٦ faster than any chart can teach them.' },
      {
        check: {
          ask: 'How do you say “five dinars”?',
          replies: ['خَمْسَة دِينَار', 'خَمْسَة دَنَانِير', 'دَنَانِير خَمْسَة', 'خَمْسُون دِينَار'],
          right: 1,
          why: 'The number comes first, then the plural: خَمْسَة دَنَانِير. خَمْسُون is fifty.',
        },
      },
      {
        lab: {
          title: 'Reading the price tags',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has written the stall’s price tags in digits for Abu Karim. Your job is to read them out.',
          steps: [
            { do: 'Look at the tag on the dates', see: 'It says ٨ دنانير. Yasmin traces the upside-down V with her pen: “ثَمَانِيَة دَنَانِير.” Eight dinars.' },
            {
              do: 'Read the scale',
              ask: 'The scale shows ٤٠ grams of coffee beans. How many grams is that?',
              replies: ['4 grams', '40 grams', '400 grams'],
              right: 1,
              why: 'The ٤ is four, and the dot-zero after it makes it forty, just as a zero does in English.',
            },
            {
              do: 'Hear a price in words',
              ask: 'Abu Karim calls out: “خَمْسَة وَعِشْرُون دِينَار.” What is the price?',
              replies: ['25', '52', '15'],
              right: 0,
              why: 'Units first: five and twenty is 25. It is not 52, and fifteen would be a different word.',
            },
            { do: 'Pay with a big note', see: 'You hand over a note marked ١٠٠. “مِئَة!” says Abu Karim, counting your change. A one and two dot-zeros: one hundred.' },
          ],
          record: 'Write your own phone number in the digits ٠–٩, then say each digit aloud in Arabic.',
          after: 'You read prices in digits and in words. That is half of every market in the Arab world.',
        },
      },
      {
        listen: {
          text: 'ثَلَاثَة دَنَانِير',
          ask: 'You hear a price at the stall. How much is it?',
          replies: ['Three dinars', 'Eight dinars', 'Ten dinars'],
          right: 0,
          why: 'Thalātha is three. Compare thamāniya, eight, which has the long -ā- in a different place and ends in -ya.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “seven.”', accept: [...arabic('سبعة', 'سبع'), ...roman('sabʿ{a|ah|}')], hint: 'sab… (the ع sound in the middle)' } },
      { translate: { ask: 'Write in Arabic or romanization: “five dinars.”', accept: [...arabic('خمسة دنانير'), ...roman('khams{a|ah|at} danānīr')], hint: 'khamsa + plural of dinar' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the digits ٠–٩ from memory with the English number beside each. Circle the three that fool you most.',
          example: '٠ zero, ١ one, ٢ two, ٣ three, ٤ four, ٥ five (like our 0!), ٦ six (like our 7!), ٧ seven, ٨ eight, ٩ nine.',
        },
      },
      { say: 'Next time you will put these numbers to work: ordering a coffee and asking “how much?” Good work today.' },
    ],
    recap: [
      'The digits ٠–٩ read left to right. Beware ٥ (five) and ٦ (six): they look like our 0 and 7.',
      'Zero to ten: صِفْر, وَاحِد, اِثْنَان, ثَلَاثَة, أَرْبَعَة, خَمْسَة, سِتَّة, سَبْعَة, ثَمَانِيَة, تِسْعَة, عَشَرَة.',
      'Twenty, thirty, fifty: عِشْرُون, ثَلَاثُون, خَمْسُون. A hundred: مِئَة. Twenty-five: five and twenty.',
      'With three to ten, count a plural thing: ثَلَاثَة دَنَانِير. One is دِينَار وَاحِد, two is دِينَارَان.',
    ],
    words: [
      { term: 'صِفْر (ṣifr)', means: 'zero', say: 'SIFR (heavy s)' },
      { term: 'وَاحِد (wāḥid)', means: 'one', say: 'WAA-hid' },
      { term: 'اِثْنَان (ithnān)', means: 'two', say: 'ith-NAAN' },
      { term: 'ثَلَاثَة (thalātha)', means: 'three', say: 'tha-LAA-tha' },
      { term: 'خَمْسَة (khamsa)', means: 'five', say: 'KHAM-sa' },
      { term: 'سَبْعَة (sabʿa)', means: 'seven', say: 'SAB-ʿa' },
      { term: 'عَشَرَة (ʿashara)', means: 'ten', say: 'ʿA-sha-ra' },
      { term: 'عِشْرُون (ʿishrūn)', means: 'twenty', say: 'ʿish-ROON' },
      { term: 'مِئَة (miʾa)', means: 'a hundred', say: 'MI-a' },
      { term: 'دِينَار (dīnār)', means: 'dinar (money)', say: 'dee-NAAR' },
      { term: 'دَنَانِير (danānīr)', means: 'dinars (plural)', say: 'da-naa-NEER' },
      { term: 'وَ (wa)', means: 'and', say: 'wa' },
    ],
    homework: {
      deed: 'Read ten Arabic numbers from real life, in digits and in words',
      how: 'Find Arabic digits in the real world: a news site in Arabic, a photo of a banknote, the Arabic keyboard on a phone, a clock. Write ten numbers in ٠–٩ and say each aloud in Arabic. Then write your own birth year in digits.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab103-3',
    title: 'At the café and the market: بكم هذا؟ and من فضلك',
    minutes: 14,
    goals: [
      'Order a drink or food with أُرِيد and مِنْ فَضْلِكَ',
      'Ask the price with بِكَمْ هَذَا؟ and understand the answer',
      'Use شُكْرًا, عَفْوًا, غَالِي and رَخِيص in a real exchange',
    ],
    steps: [
      {
        say: 'Now it all comes together. You can want, you can count, and you can say please. That is everything a café or a market asks of you.',
        board: {
          title: 'ARAB 103 · Café and market',
          lines: [
            'أُرِيد قَهْوَة، مِنْ فَضْلِكَ',
            'I want a coffee, please.',
            'بِكَمْ هَذَا؟   How much is this?',
            'شُكْرًا · عَفْوًا   Thank you · You’re welcome',
          ],
        },
      },
      {
        say: 'مِنْ فَضْلِكَ is literally “from your favor.” Notice the ending: -ka for a man, -ki for a woman. Written without marks, both look the same.',
        board: {
          title: 'Please, and excuse me',
          lines: [
            'مِنْ فَضْلِكَ   min faḍlak — please (to a man)',
            'مِنْ فَضْلِكِ   min faḍlik — please (to a woman)',
            'لَوْ سَمَحْتَ   law samaḥt — excuse me (to a woman: samaḥti)',
            'تَفَضَّل   tafaḍḍal — here you are · go ahead',
          ],
        },
      },
      { phrase: { text: 'مِنْ فَضْلِكَ', say: 'min FAD-lak · (to a woman: min FAD-lik)', means: 'please' } },
      { phrase: { text: 'أُرِيد قَهْوَة مِنْ فَضْلِكَ', say: 'urīd qahwa min faḍlak · oo-REED QAH-wa min FAD-lak', means: 'I want coffee, please' } },
      {
        say: 'Ordering is just أُرِيد plus the thing. Add مَعَ for “with” or بِدُون for “without.” A coffee with no sugar is the easiest thing to ask for.',
        board: {
          title: 'Ordering',
          lines: [
            'أُرِيد + the thing: قَهْوَة · شَاي · عَصِير · مَاء',
            'مَعَ سُكَّر   maʿa sukkar — with sugar',
            'بِدُون سُكَّر   bidūn sukkar — without sugar',
            'قَهْوَة وَاحِدَة   one coffee · خُبْز وَاحِد   one bread',
          ],
        },
      },
      { say: 'A request without مِنْ فَضْلِكَ can sound abrupt. With it, even a one-word order is met with real warmth, whatever your accent.' },
      { speak: { text: 'أُرِيد شَاي مَعَ سُكَّر', say: 'urīd shāy maʿa sukkar · oo-REED SHAAY MA-ʿa SUK-kar', means: 'I want tea with sugar' } },
      { say: 'You may like to know this: English “coffee” comes from قَهْوَة, and “sugar” from سُكَّر. Both traveled from Arabic through other languages.' },
      { say: 'The word for “one” follows the thing: وَاحِدَة for a feminine thing, وَاحِد for a masculine one. قَهْوَة has the ة: feminine. خُبْز is masculine.' },
      { speak: { text: 'قَهْوَة بِدُون سُكَّر مِنْ فَضْلِكَ', say: 'qahwa bidūn sukkar min faḍlak · QAH-wa bi-DOON SUK-kar min FAD-lak', means: 'Coffee without sugar, please' } },
      {
        check: {
          ask: 'You want tea without sugar. Which order is right?',
          replies: ['أُرِيد شَاي مَعَ سُكَّر', 'أَشْرَب سُكَّر بِدُون شَاي', 'أُرِيد سُكَّر بِدُون شَاي', 'أُرِيد شَاي بِدُون سُكَّر، مِنْ فَضْلِكَ'],
          right: 3,
          why: 'Urīd shāy bidūn sukkar: I want tea without sugar. The first has sugar, and the other two mix the words up.',
        },
      },
      {
        say: 'Now the price. بِكَمْ is “for how much?” Use هَذَا for a masculine thing and هَذِهِ for a feminine one, as you learned with “this is” in ARAB 102.',
        board: {
          title: 'How much?',
          lines: [
            'بِكَمْ هَذَا؟   bikam hādhā? (خُبْز, تَمْر, عَصِير)',
            'بِكَمْ هَذِهِ؟   bikam hādhihi? (قَهْوَة, قِرْفَة)',
            'Answer: a number + the plural, as in lesson 2:',
            'ثَلَاثَة دَنَانِير   three dinars',
          ],
        },
      },
      { phrase: { text: 'بِكَمْ هَذَا؟', say: 'bikam hādhā · bi-KAM HAA-dhaa', means: 'How much is this?' } },
      { say: 'If you do not catch the price, do not guess. Say مَرَّة ثَانِيَة، مِنْ فَضْلِكَ: once more, please. It is the most useful phrase for a learner.' },
      { phrase: { text: 'مَرَّة ثَانِيَة، مِنْ فَضْلِكَ', say: 'marra thāniya, min faḍlak · MAR-ra thaa-NI-ya, min FAD-lak', means: 'Once more, please' } },
      { speak: { text: 'بِكَمْ هَذِهِ؟', say: 'bikam hādhihi · bi-KAM HAA-dhi-hi', means: 'How much is this one? (a feminine thing)' } },
      { say: 'Milk is حَلِيب, ḥalīb, and juice is عَصِير. With a coffee you might add حَلِيب, or ask for a cold juice. You can already order all of it.' },
      { say: 'In many markets and souks, bargaining is a friendly game. In shops with fixed price tags, it is not. Watch what the people around you do.' },
      {
        lab: {
          title: 'Buying saffron from Abu Karim',
          at: 2,
          intro: 'Back to the spice stall. Abu Karim has a little box of saffron. Let us buy it, politely, in Arabic.',
          steps: [
            { do: 'Greet Abu Karim', see: 'He opens his arms: “أَهْلًا وَسَهْلًا! تَفَضَّل.” Welcome, come and look. You answer: “شُكْرًا.”' },
            {
              do: 'Ask for the saffron',
              ask: 'You want a box of saffron (زَعْفَرَان). What do you say?',
              replies: ['تُرِيد زَعْفَرَان؟', 'آكُل زَعْفَرَان', 'أُرِيد زَعْفَرَان، مِنْ فَضْلِكَ'],
              right: 2,
              why: 'Urīd means “I want,” and min faḍlak makes it polite. تُرِيد asks him if he wants it, and آكُل says you eat it.',
            },
            {
              do: 'Ask the price',
              ask: 'You point at the little box. Saffron is a masculine word. What do you ask?',
              replies: ['بِكَمْ هَذَا؟', 'بِكَمْ هَذِهِ؟'],
              right: 0,
              why: 'Zaʿfarān is masculine, so hādhā. You would use hādhihi for a feminine thing such as قَهْوَة.',
            },
            {
              do: 'Hear his price',
              ask: 'Abu Karim says: “بِخَمْسَةِ دَنَانِير فَقَط!” What does he mean?',
              replies: ['Five dinars, and that is all', 'Fifty dinars, no more', 'Only for five days'],
              right: 0,
              why: 'Bi- means “for.” Khamsa is five (it ends in -ati after bi-), danānīr is dinars, and faqaṭ is “only.” He is saying it is cheap.',
            },
            { do: 'Say it is too much', see: 'You say “غَالِي!” with a smile: expensive. He laughs and answers “رَخِيص! رَخِيص!”: cheap, cheap! Both words are yours now. Then you both agree, and you say “شُكْرًا.”' },
          ],
          record: 'Write your whole order: the greeting, what you want, the price question and the thanks.',
          after: 'You ordered, asked the price and thanked him. That is a real market conversation.',
        },
      },
      { say: 'Two tiny words carry a whole order: مَعَ, with, and بِدُون, without. Listen for them in the next one, because the rest you already know.' },
      {
        listen: {
          text: 'أُرِيد شَاي بِدُون سُكَّر',
          ask: 'The customer at the next table says this. What does he want?',
          replies: ['Tea with sugar', 'Tea without sugar', 'Coffee without sugar'],
          right: 1,
          why: 'Shāy is tea and bidūn is “without,” so tea with no sugar. “With” would be maʿa.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I want coffee without sugar, please.”', accept: [...arabic('أريد قهوة بدون سكر من فضلك', 'من فضلك أريد قهوة بدون سكر'), ...roman('urīd {q|k}ahwa{h|} bidūn suk{k|}ar min faḍl{a|i}k', 'min faḍl{a|i}k urīd {q|k}ahwa{h|} bidūn suk{k|}ar')], hint: 'urīd … bidūn … min faḍlak' } },
      { translate: { ask: 'Write in Arabic or romanization: “How much is this?”', accept: [...arabic('بكم هذا'), ...roman('bikam hā{dh|th|z|d}ā')], hint: 'bi + kam + this (masculine)' } },
      {
        check: {
          ask: 'You buy a bag of dates (تَمْر, masculine) and hear “ثَلَاثَة دَنَانِير.” You say thank you. What does the seller reply?',
          replies: ['عَفْوًا', 'بِكَمْ هَذَا؟', 'أُرِيد تَمْر', 'غَالِي'],
          right: 0,
          why: 'ʿAfwan is the usual “you’re welcome.” The other replies ask the price, ask for dates, or say expensive.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you ask the price of something, and how do you choose between هَذَا and هَذِهِ?',
          look: ['بِكَمْ', 'masculine', 'feminine', 'هَذَا', 'هَذِهِ'],
          model: 'You say بِكَمْ هَذَا؟ for a masculine thing and بِكَمْ هَذِهِ؟ for a feminine thing (often one ending in ة). Then you listen for a number and a plural.',
        },
      },
      { say: 'Next time: saying what you have with عِنْدِي, and asking with هَلْ and مُمْكِن. Excellent work today.' },
    ],
    recap: [
      'Order with أُرِيد + the thing, and add مِنْ فَضْلِكَ: -ak to a man, -ik to a woman.',
      'مَعَ is “with” and بِدُون is “without”: أُرِيد شَاي بِدُون سُكَّر.',
      'Ask the price with بِكَمْ هَذَا؟ (masculine) or بِكَمْ هَذِهِ؟ (feminine). Hear it as a number plus a plural.',
      'Say شُكْرًا and answer عَفْوًا. غَالِي is expensive, رَخِيص is cheap, فَقَط is only.',
    ],
    words: [
      { term: 'مِنْ فَضْلِكَ (min faḍlak)', means: 'please', say: 'min FAD-lak' },
      { term: 'لَوْ سَمَحْتَ (law samaḥt)', means: 'excuse me', say: 'law SA-maht' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
      { term: 'عَفْوًا (ʿafwan)', means: 'you’re welcome', say: 'AF-wan (throat ʿ)' },
      { term: 'بِكَمْ (bikam)', means: 'how much (for)', say: 'bi-KAM' },
      { term: 'هَذَا (hādhā)', means: 'this (masculine)', say: 'HAA-dhaa' },
      { term: 'هَذِهِ (hādhihi)', means: 'this (feminine)', say: 'HAA-dhi-hi' },
      { term: 'عَصِير (ʿaṣīr)', means: 'juice', say: 'ʿa-SEER' },
      { term: 'سُكَّر (sukkar)', means: 'sugar', say: 'SUK-kar' },
      { term: 'مَعَ (maʿa)', means: 'with', say: 'MA-ʿa' },
      { term: 'بِدُون (bidūn)', means: 'without', say: 'bi-DOON' },
      { term: 'غَالِي (ghālī)', means: 'expensive', say: 'GHAA-lee' },
      { term: 'رَخِيص (rakhīṣ)', means: 'cheap', say: 'ra-KHEES' },
      { term: 'فَقَط (faqaṭ)', means: 'only', say: 'FA-qat' },
    ],
    homework: {
      deed: 'Order something in Arabic and ask the price, for real',
      how: 'Go to an Arabic or Middle Eastern café, bakery or grocery and order with أُرِيد … مِنْ فَضْلِكَ and ask بِكَمْ هَذَا؟ If there is none near you, find an Arabic menu online and act out a whole meal aloud, writing each price in ٠–٩.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab103-4',
    title: 'Having and asking: عندي, هل …؟, ممكن …؟',
    minutes: 14,
    goals: [
      'Say what you have, and what you do not have, with عِنْدِي and لَيْسَ عِنْدِي',
      'Ask yes-or-no questions with هَلْ and answer نَعَم or لَا',
      'Ask politely for something with مُمْكِن',
    ],
    steps: [
      {
        say: 'Last piece. You can order and pay. Now you learn to ask whether they have something, and to ask for things politely.',
        board: {
          title: 'ARAB 103 · Having and asking',
          lines: [
            'عِنْدِي أَخ   I have a brother',
            'هَلْ عِنْدَكَ مَاء؟   Do you have water?',
            'مُمْكِن مَاء؟   Could I have water?',
            'نَعَم · لَا · لَيْسَ عِنْدِي   yes · no · I do not have',
          ],
        },
      },
      { say: 'Arabic has no everyday verb “to have.” It says “at me.” عِنْد means at or with, so “at me there is a brother” is how you say “I have a brother.”' },
      {
        say: 'You know the ending -ī, “my,” from أَخِي. It is the same ending here. The others are -ak, -ik, -hu, -hā and -nā.',
        board: {
          title: 'Who has it?',
          lines: [
            'عِنْدِي   ʿindī — I have',
            'عِنْدَكَ / عِنْدَكِ   ʿindak / ʿindik — you have (man / woman)',
            'عِنْدَهُ   ʿindahu — he has',
            'عِنْدَهَا   ʿindahā — she has',
            'عِنْدَنَا   ʿindanā — we have',
          ],
        },
      },
      { say: 'And for yes and no: نَعَم is yes and لَا is no. To be clear, repeat what you have: نَعَم، عِنْدِي, yes, I have it.' },
      { phrase: { text: 'عِنْدِي أَخ وَأُخْت', say: 'ʿindī akh wa-ukht · ʿIN-dee AKH wa-OOKHT', means: 'I have a brother and a sister' } },
      { say: 'There is no word for “a.” عِنْدِي سَيَّارَة is “I have a car.” Arabic does not say the little word at all, and neither should you.' },
      {
        say: 'To say you do not have it, put لَيْسَ in front. In everyday speech across much of the Arab world you will also hear مَا عِنْدِي. Same meaning.',
        board: {
          title: 'I do not have',
          lines: [
            'لَيْسَ عِنْدِي سُكَّر   laysa ʿindī sukkar',
            'I have no sugar',
            'In speech, often: مَا عِنْدِي سُكَّر   mā ʿindī sukkar',
            'لَا أُرِيد سُكَّر = I do not want sugar (a different idea)',
          ],
        },
      },
      {
        check: {
          ask: 'A café has run out. Which sentence says “I have no sugar”?',
          replies: ['عِنْدِي سُكَّر', 'لَيْسَ عِنْدِي سُكَّر', 'لَا أُرِيد سُكَّر', 'هَلْ عِنْدَكَ سُكَّر؟'],
          right: 1,
          why: 'Laysa ʿindī sukkar. لَا أُرِيد says you do not want it, and the last one is a question.',
        },
      },
      {
        say: 'To ask a yes-or-no question, say هَلْ first. It is a question mark you say out loud. Keep the rest of the sentence just as it was.',
        board: {
          title: 'Yes-or-no questions',
          lines: [
            'هَلْ عِنْدَكَ مَاء؟   Do you have water?',
            'نَعَم، عِنْدِي.   Yes, I do.',
            'لَا، لَيْسَ عِنْدِي.   No, I do not.',
            'هَلْ تُرِيد شَاي؟   Do you want tea?',
            'هَلْ عِنْدَكُمْ غُرْفَة؟   Do you (all) have a room?',
          ],
        },
      },
      { say: 'To a shop or a hotel desk, many people say -kum, “you all,” as if speaking to the whole business. عِنْدَكُمْ, ʿindakum, is common and polite.' },
      { phrase: { text: 'هَلْ عِنْدَكَ مَاء؟', say: 'hal ʿindak māʾ · HAL ʿIN-dak MAA-ʾ', means: 'Do you have water?' } },
      { phrase: { text: 'نَعَم، عِنْدِي', say: 'naʿam, ʿindī · NA-ʿam, ʿIN-dee', means: 'Yes, I have (it)' } },
      { speak: { text: 'هَلْ عِنْدَكُمْ غُرْفَة؟', say: 'hal ʿindakum ghurfa · HAL ʿin-DA-kum GHUR-fa', means: 'Do you have a room?' } },
      { say: 'Compare أُرِيد مَاء, “I want water,” which is direct, and مُمْكِن مَاء؟, which is softer. Both work, but مُمْكِن sounds gentler with a stranger.' },
      { speak: { text: 'لَا، لَيْسَ عِنْدِي', say: 'lā, laysa ʿindī · LAA, LAY-sa ʿIN-dee', means: 'No, I do not have (it)' } },
      {
        say: 'One more tool: مُمْكِن, “possible.” Say it with the thing you want and you have a polite request: “is water possible?” It works almost anywhere.',
        board: {
          title: 'Asking politely',
          lines: [
            'مُمْكِن مَاء، مِنْ فَضْلِكَ؟   Could I have water, please?',
            'مُمْكِن الْحِسَاب؟   Could I have the bill?',
            'Answers: طَبْعًا ṭabʿan — of course',
            'تَفَضَّل tafaḍḍal — here you are',
            'آسِف āsif — sorry (a woman says آسِفَة)',
          ],
        },
      },
      { phrase: { text: 'مُمْكِن مَاء، مِنْ فَضْلِكَ؟', say: 'mumkin māʾ, min faḍlak · MUM-kin MAA-ʾ, min FAD-lak', means: 'Could I have water, please?' } },
      { speak: { text: 'مُمْكِن الْحِسَاب؟', say: 'mumkin al-ḥisāb · MUM-kin al-hi-SAAB', means: 'Could I have the bill?' } },
      { say: 'When someone says طَبْعًا or تَفَضَّل, answer شُكْرًا. When you cannot help, say آسِف. Those few words keep every exchange kind.' },
      {
        check: {
          ask: 'The waiter has brought your food but forgot the water. Which request is politest?',
          replies: ['هَلْ عِنْدِي مَاء؟', 'لَيْسَ عِنْدِي مَاء', 'مُمْكِن مَاء، مِنْ فَضْلِكَ؟', 'أَشْرَب مَاء كُلّ يَوْم'],
          right: 2,
          why: 'Mumkin māʾ, min faḍlak: could I have water, please? The others ask if you have water, say you have none, or say you drink water daily.',
        },
      },
      {
        lab: {
          title: 'At the hotel desk',
          at: 0,
          intro: 'Come to the demonstration table. I will be the hotel clerk, and you are the guest. Use only what you know today.',
          steps: [
            { do: 'Walk up to the desk', see: 'I look up and smile: “مَرْحَبًا! تَفَضَّل.” You greet me back with مَرْحَبًا, as you did in ARAB 101.' },
            {
              do: 'Ask if there is a room',
              ask: 'Which question do you ask?',
              replies: ['هَلْ عِنْدِي غُرْفَة؟', 'لَيْسَ عِنْدَكُمْ غُرْفَة', 'هَلْ عِنْدَكُمْ غُرْفَة؟'],
              right: 2,
              why: 'Hal ʿindakum ghurfa: do you (all) have a room? The first asks whether you have one, and the second says they have none.',
            },
            { do: 'Hear the answer', see: '“نَعَم، عِنْدَنَا غُرْفَة.” Yes, we have a room. The ending -nā is “our,” so ʿindanā is “we have”: at us, the hotel.' },
            {
              do: 'Ask for water in the room',
              ask: 'You would like water brought up. Which polite question?',
              replies: ['مُمْكِن مَاء؟', 'عِنْدِي مَاء', 'أَشْرَب مَاء'],
              right: 0,
              why: 'Mumkin māʾ is a polite request. عِنْدِي says you have water, and أَشْرَب says you drink it.',
            },
            { do: 'Thank the clerk', see: 'You say “شُكْرًا” and I answer “عَفْوًا.” Four lessons of ARAB 103, one conversation, and it all came from you.' },
          ],
          record: 'Write a short dialogue at a hotel desk or shop, using هَلْ عِنْدَكُمْ and مُمْكِن.',
          after: 'You asked, you were answered and you were polite. That is the whole point of this class.',
        },
      },
      {
        listen: {
          text: 'هَلْ عِنْدَكَ سُكَّر؟',
          ask: 'A friend asks you this. What does she want to know?',
          replies: ['Whether you have sugar', 'Whether you want sugar', 'How much the sugar costs'],
          right: 0,
          why: 'Hal opens the yes-or-no question, and ʿindak is “you have.” She is asking whether you have sugar.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I have a car.”', accept: [...arabic('عندي سيارة'), ...roman('{ʿind|ʿand}{ī|y} {sayy|say}āra{h|}')], hint: 'ʿindī + car (no word for “a”)' } },
      { translate: { ask: 'Write in Arabic or romanization: “Do you have water?” (to a man)', accept: [...arabic('هل عندك ماء'), ...roman('hal ʿindak māʾ')], hint: 'hal + ʿindak + water' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a short shop dialogue in Arabic: ask if they have something, ask the price, ask for something politely, and say thanks.',
          example: 'هَلْ عِنْدَكُمْ عَصِير؟ نَعَم. بِكَمْ هَذَا؟ ثَلَاثَة دَنَانِير. مُمْكِن مَاء؟ طَبْعًا. شُكْرًا.',
        },
      },
      { say: 'That is ARAB 103. You can want, drink, eat, count, order, bargain a little, and ask. Next class: finding your way around.' },
    ],
    recap: [
      'Arabic says “at me”: عِنْدِي I have, عِنْدَكَ you have, عِنْدَهُ he has, عِنْدَهَا she has, عِنْدَنَا we have.',
      'Not having: لَيْسَ عِنْدِي, and in speech often مَا عِنْدِي. There is no word for “a.”',
      'هَلْ in front makes a yes-or-no question. Answer نَعَم or لَا, and to a shop say عِنْدَكُمْ.',
      'مُمْكِن + thing is a polite request: مُمْكِن مَاء، مِنْ فَضْلِكَ؟ Answers: طَبْعًا, تَفَضَّل.',
    ],
    words: [
      { term: 'عِنْدِي (ʿindī)', means: 'I have (at me)', say: 'ʿIN-dee' },
      { term: 'عِنْدَكَ (ʿindak)', means: 'you have (to a man)', say: 'ʿIN-dak' },
      { term: 'عِنْدَنَا (ʿindanā)', means: 'we have', say: 'ʿin-DA-naa' },
      { term: 'هَلْ (hal)', means: 'a yes-or-no question', say: 'HAL' },
      { term: 'نَعَم (naʿam)', means: 'yes', say: 'NA-ʿam' },
      { term: 'لَا (lā)', means: 'no', say: 'LAA' },
      { term: 'لَيْسَ (laysa)', means: 'is not · do not have (with عِنْد)', say: 'LAY-sa' },
      { term: 'مُمْكِن (mumkin)', means: 'possible · could I have', say: 'MUM-kin' },
      { term: 'غُرْفَة (ghurfa)', means: 'room', say: 'GHUR-fa' },
      { term: 'سَيَّارَة (sayyāra)', means: 'car', say: 'say-YAA-ra' },
      { term: 'الْحِسَاب (al-ḥisāb)', means: 'the bill', say: 'al-hi-SAAB' },
      { term: 'طَبْعًا (ṭabʿan)', means: 'of course', say: 'TAB-ʿan' },
    ],
    homework: {
      deed: 'Write and act out a six-line shop dialogue in Arabic',
      how: 'Write six lines for a shop or hotel using عِنْدِي or لَيْسَ عِنْدِي, هَلْ عِنْدَكَ, مُمْكِن, بِكَمْ هَذَا and مِنْ فَضْلِكَ. Then act both parts aloud, record a 30-second voice memo and listen back for stumbles.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which verb means “we drink”?',
    replies: ['أَشْرَب', 'نَشْرَب', 'يَشْرَب', 'تَشْرَب'],
    right: 1,
    why: 'The ن at the front means we: nashrab. أ is I, ي is he, and ت is you or she.',
  },
  {
    ask: 'What does آكُل mean, and why does it begin with the long آ?',
    replies: ['I eat; two hamzas of أَأْكُل melt into آ', 'He eats; it is a long alif', 'I drink; the verb is odd', 'We eat; it is a long alif'],
    right: 0,
    why: 'Ākul is “I eat.” The I-form should be أَأْكُل, and two hamzas in a row join into a single آ.',
  },
  {
    ask: 'A man asks you: “هَلْ تُرِيد شَاي؟” What is he asking?',
    replies: ['Do I want tea?', 'How much is the tea?', 'Do you want tea?', 'Do you have tea?'],
    right: 2,
    why: 'Hal opens a yes-or-no question and turīd is “you want.” He is asking whether you want tea.',
  },
  {
    ask: 'A price tag reads ٤٥. Which number is it?',
    replies: ['54', '4.5', '405', '45'],
    right: 3,
    why: 'Digits read from the left: ٤ then ٥ is forty-five. Only the words run from the right.',
  },
  {
    ask: 'How do you say “five dinars”?',
    replies: ['خَمْسَة دَنَانِير', 'خَمْسَة دِينَار', 'دَنَانِير خَمْسَة', 'خَمْسُون دِينَار'],
    right: 0,
    why: 'The number comes first and then the plural of dinar. خَمْسُون would be fifty.',
  },
  {
    ask: 'The seller says “خَمْسَة وَعِشْرُون.” Which number is that?',
    replies: ['52', '25', '15', '205'],
    right: 1,
    why: 'Arabic puts the units first: five and twenty is 25. Fifty-two would be اِثْنَان وَخَمْسُون, two and fifty.',
  },
  {
    ask: 'You point at a tray of dates (تَمْر, masculine) and want the price. Which question do you ask?',
    replies: ['بِكَمْ هَذِهِ؟', 'مِنْ فَضْلِكَ هَذَا؟', 'هَلْ هَذَا؟', 'بِكَمْ هَذَا؟'],
    right: 3,
    why: 'Bikam hādhā? asks the price of a masculine thing. هَذِهِ is for a feminine thing.',
  },
  {
    ask: 'What does هَلْ do at the start of a sentence?',
    replies: ['It means “not”', 'It means “and”', 'It makes the sentence a yes-or-no question', 'It puts the verb in the past'],
    right: 2,
    why: 'Hal is a spoken question mark: هَلْ عِنْدَكَ مَاء؟ is “Do you have water?”',
  },
  {
    ask: 'Which sentence means “I have no sugar”?',
    replies: ['لَا أُرِيد سُكَّر', 'لَيْسَ عِنْدِي سُكَّر', 'هَلْ عِنْدَكَ سُكَّر؟', 'عِنْدِي سُكَّر'],
    right: 1,
    why: 'Laysa ʿindī sukkar. لَا أُرِيد is “I do not want sugar,” and the others ask or say you have it.',
  },
  {
    ask: 'At a café you need the bill. Which request is polite and correct?',
    replies: ['مُمْكِن الْحِسَاب؟', 'عِنْدِي الْحِسَاب', 'هَلْ أُرِيد الْحِسَاب؟', 'أَشْرَب الْحِسَاب'],
    right: 0,
    why: 'Mumkin al-ḥisāb? is “could I have the bill?” عِنْدِي says you have it, and أَشْرَب says you drink it.',
  },
];
