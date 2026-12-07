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
      deed: 'Order something in Arabic and ask the price, in real life',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab103-5',
    title: 'Practice: more verbs for a whole day',
    minutes: 13,
    goals: [
      'Use eight everyday verbs, from أَذْهَب to أَفْهَم, with the right front letter',
      'Say what another person does, and what a woman you speak to does',
      'Catch the three most common slips in a present-tense sentence',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Unit one gave you the tools. This unit is practice. Today we run eight verbs through a whole day, and then we learn to check our own work.',
        board: {
          title: 'ARAB 103 · Practice: verbs',
          lines: [
            'أَذْهَب   adhhab — I go',
            'أَعْمَل   aʿmal — I work, I do',
            'أَكْتُب   aktub — I write · أَقْرَأ   aqraʾ — I read',
            'أُحِبّ   uḥibb — I like, I love',
            'أَعْرِف   aʿrif — I know · أَفْهَم   afham — I understand',
          ],
        },
      },
      { say: 'The rule has not changed. The stem stays and the front letter says who. أ is I, so you can already say all of these. Listen, then repeat after me.' },
      { phrase: { text: 'أَذْهَب إِلَى الْعَمَل', say: 'adhhab ilā al-ʿamal · ADH-hab i-LAA al-ʿA-mal', means: 'I go to work' } },
      {
        say: 'Two small words make longer sentences. إِلَى means “to” and فِي means “in.” Both come before the place. ARAB 104 will give you many more.',
        board: {
          title: 'To and in',
          lines: [
            'أَذْهَب إِلَى الْمَدْرَسَة   I go to school',
            'أَسْكُن فِي مَدِينَة   I live in a city',
            'أَعْمَل فِي مَطْعَم   I work in a restaurant',
            'أَقْرَأ كِتَاب · أَكْتُب رِسَالَة   a book · a message',
          ],
        },
      },
      { phrase: { text: 'أَسْكُن فِي مَدِينَة', say: 'askun fī madīna · AS-kun fee ma-DEE-na', means: 'I live in a city' } },
      {
        say: 'Now the whole family of one verb. Same stem ك ت ب, four front letters, and the woman’s ending. Say each one aloud as you read it.',
        board: {
          title: 'One stem, every person',
          lines: [
            'أَكْتُب   aktub — I write',
            'نَكْتُب   naktub — we write',
            'يَكْتُب   yaktub — he writes',
            'تَكْتُب   taktub — you (man) write · she writes',
            'تَكْتُبِين   taktubīn — you (woman) write',
          ],
        },
      },
      { say: 'The vowel inside a verb belongs to that verb. أَكْتُب has a damma, أَشْرَب has a fatha, أَعْرِف has a kasra. So learn each I-form whole, as a word.' },
      { speak: { text: 'أَقْرَأ كِتَاب', say: 'aqraʾ kitāb · AQ-raʾ ki-TAAB', means: 'I read a book' } },
      { say: 'Two more verbs of the heart and head. أُحِبّ is “I like” or “I love.” أَعْرِف is “I know” a person, a place, a thing. أَفْهَم is “I understand.”' },
      { check: {
        ask: 'Your brother reads a book every evening. Which verb says “he reads”?',
        replies: ['أَقْرَأ', 'تَقْرَأِين', 'يَقْرَأ', 'نَقْرَأ'],
        right: 2,
        why: 'Yaqraʾ: ي for he. أ is I, ن is we, and تَقْرَأِين is said to a woman.',
      } },
      {
        say: 'Now the mistakes that really happen. Learners slip in three places. Learn to see them on paper and you will hear them in your own mouth.',
        board: {
          title: 'Three common slips',
          lines: [
            '1  أَنَا يَشْرَب  →  أَنَا أَشْرَب   (match the front letter)',
            '2  أَشْرَب لَا قَهْوَة  →  لَا أَشْرَب قَهْوَة',
            '   (لَا goes in front of the verb)',
            '3  أَنْتِ تَكْتُب  →  أَنْتِ تَكْتُبِين',
            '   (a woman spoken to gets ـِين)',
          ],
        },
      },
      { phrase: { text: 'لَا أَفْهَم', say: 'lā afham · LAA AF-ham', means: 'I do not understand' } },
      {
        say: 'Here is a check you can run on any sentence you write. It takes ten seconds. Put the questions in your head and ask them every time.',
        board: {
          title: 'The ten-second check',
          lines: [
            '1  Who is doing it?',
            '2  Does the front letter match that person?',
            '3  Is لَا, if I need it, right before the verb?',
            '4  Is the person a woman spoken to? Add ـِين.',
            '5  Say it aloud once. Does it sound like the others?',
          ],
        },
      },
      { speak: { text: 'لَا أَعْرِف', say: 'lā aʿrif · LAA aʿ-RIF', means: 'I do not know' } },
      { phrase: { text: 'أُحِبّ الشَّاي', say: 'uḥibb ash-shāy · u-HIBB ash-SHAAY', means: 'I like tea' } },
      { speak: { text: 'أَكْتُب رِسَالَة', say: 'aktub risāla · AK-tub ri-SAA-la', means: 'I write a message' } },
      { say: 'Now you try. Yasmin has written a diary page at the reed pen desk, and a few lines have slips in them. Your job is to find them with the check.' },
      {
        lab: {
          title: 'Finding the slips in Yasmin’s diary',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin wants a second pair of eyes on her diary. Run the ten-second check on each line.',
          steps: [
            { do: 'Read line one', see: 'She wrote “أَنَا أَكْتُب كُلّ يَوْم.” You check: who? I. Front letter? أ. Right! Nothing to fix.' },
            {
              do: 'Check line two',
              ask: 'She wrote “هِيَ أَقْرَأ كِتَاب” about her sister. What is wrong?',
              replies: ['Nothing, it is correct', 'The front letter should be ت for she', 'لَا is missing', 'The verb should be يَقْرَأ'],
              right: 1,
              why: 'Her sister is she, so the verb needs ت: هِيَ تَقْرَأ. The أ in her line means I. يَقْرَأ is he.',
            },
            {
              do: 'Check line three',
              ask: 'She wrote “أَقْرَأ لَا كِتَاب.” Which line fixes it?',
              replies: ['لَا أَقْرَأ كِتَاب', 'أَقْرَأ كِتَاب لَا', 'لَا يَقْرَأ كِتَاب'],
              right: 0,
              why: 'The لَا goes before the verb: lā aqraʾ kitāb, “I do not read a book.” The last one changes who.',
            },
            {
              do: 'Check the line for her mother',
              ask: 'She asks her mother: “أَنْتِ تَعْمَل كُلّ يَوْم؟” What is the slip?',
              replies: ['It needs ـِين: تَعْمَلِين', 'It should start with أ', 'It needs لَا'],
              right: 0,
              why: 'Her mother is a woman spoken to, so the verb takes ـِين: taʿmalīn. The ت is already right.',
            },
          ],
          record: 'Write six sentences of your own day with six different verbs. Run the check on each one.',
          after: 'You found three slips by method, not by luck. That is how a learner becomes sure.',
        },
      },
      { say: 'Say each mended line aloud, too. If a sentence feels odd in your mouth, it often has a slip in it. Your ear is a checker as well.' },
      { say: 'Notice what you just did. You did not guess and you did not look up the answer. You ran the check. That habit is worth more than any single verb.' },
      {
        listen: {
          text: 'يَقْرَأ كِتَاب كُلّ يَوْم',
          ask: 'You hear this about a neighbor. Who reads every day?',
          replies: ['He does', 'I do', 'We do'],
          right: 0,
          why: 'The ي at the front means he: yaqraʾ. For I you would hear أ and for we you would hear ن.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “She writes a message.”', accept: [...arabic('تكتب رسالة', 'هي تكتب رسالة'), ...roman('{hiya |}taktub risāla{h|}')], hint: 'ت for she + write + message' } },
      { translate: { ask: 'Write in Arabic or romanization: “I work every day.”', accept: [...arabic('أعمل كل يوم', 'أنا أعمل كل يوم'), ...roman('{ana |}aʿmal {kull|kul}{a|u|} {yawm|yom|yaum}')], hint: 'aʿmal + every day' } },
      { check: {
        ask: 'You want to say “we live in a city.” Which verb do you need?',
        replies: ['أَسْكُن', 'يَسْكُن', 'نَسْكُن', 'تَسْكُنِين'],
        right: 2,
        why: 'Naskun: ن is we. أَسْكُن is I, يَسْكُن is he, and تَسْكُنِين is a woman spoken to.',
      } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the I, we, he and she forms of two verbs from today. Underline the front letter of each.',
          example: 'أَعْمَل aʿmal · نَعْمَل naʿmal · يَعْمَل yaʿmal · تَعْمَل taʿmal; أَقْرَأ · نَقْرَأ · يَقْرَأ · تَقْرَأ',
        },
      },
      { say: 'Next time: numbers in real prices. You will add, make change and read tens up to ninety. Good work today.' },
    ],
    recap: [
      'Eight verbs of a day: أَذْهَب, أَعْمَل, أَكْتُب, أَقْرَأ, أَسْكُن, أُحِبّ, أَعْرِف, أَفْهَم. Learn each I-form whole.',
      'The front letter says who: أ I, ن we, ي he, ت you or she. A woman spoken to adds ـِين.',
      'The three slips: a front letter that does not match, لَا after the verb, and a missing ـِين.',
      'Run the ten-second check on every sentence you write, then say it aloud.',
    ],
    words: [
      { term: 'أَذْهَب (adhhab)', means: 'I go', say: 'ADH-hab' },
      { term: 'أَعْمَل (aʿmal)', means: 'I work, I do', say: 'ʿA-mal' },
      { term: 'أَكْتُب (aktub)', means: 'I write', say: 'AK-tub' },
      { term: 'أَقْرَأ (aqraʾ)', means: 'I read', say: 'AQ-ra' },
      { term: 'أَسْكُن (askun)', means: 'I live (in a place)', say: 'AS-kun' },
      { term: 'أُحِبّ (uḥibb)', means: 'I like, I love', say: 'u-HIBB' },
      { term: 'أَعْرِف (aʿrif)', means: 'I know (a person or place)', say: 'ʿa-RIF' },
      { term: 'أَفْهَم (afham)', means: 'I understand', say: 'AF-ham' },
      { term: 'إِلَى (ilā)', means: 'to', say: 'i-LAA' },
      { term: 'فِي (fī)', means: 'in', say: 'FEE' },
      { term: 'رِسَالَة (risāla)', means: 'a message, a letter', say: 'ri-SAA-la' },
      { term: 'مَدِينَة (madīna)', means: 'a city', say: 'ma-DEE-na' },
    ],
    homework: {
      deed: 'Write a day in your life in ten Arabic sentences and check each one',
      how: '1. On paper or in a notes app, write ten sentences about your real day using at least six different verbs from today. 2. Run the ten-second check on each one and put a tick beside it, or a correction. 3. Read all ten aloud and record it on your phone. 4. Save the page and the recording: that is what you show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab103-6',
    title: 'Practice: tens, totals and change',
    minutes: 13,
    goals: [
      'Say and read the tens from twenty to ninety, and numbers like 34 and 68',
      'Add up prices written in digits, and work out the change',
      'Say a price aloud with the right plural or singular',
    ],
    steps: [
      {
        say: 'Last time you counted to ten and said twenty, fifty and a hundred. Real prices live in between, so today we fill the gap and do some sums.',
        board: {
          title: 'ARAB 103 · The tens',
          lines: [
            '٢٠ عِشْرُون · ٣٠ ثَلَاثُون · ٤٠ أَرْبَعُون',
            '٥٠ خَمْسُون · ٦٠ سِتُّون',
            '٧٠ سَبْعُون · ٨٠ ثَمَانُون · ٩٠ تِسْعُون',
            'All the tens end in ـُون (or ـِين: the same number).',
          ],
        },
      },
      { say: 'Each ten is built from the unit you know, with ـُون on the end: thalātha, thalāthūn. Arbaʿa, arbaʿūn. Khamsa, khamsūn. Say the whole row.' },
      { speak: { text: 'عِشْرُون، ثَلَاثُون، أَرْبَعُون، خَمْسُون', say: 'ʿish-ROON, tha-laa-THOON, ar-baʿ-OON, kham-SOON', means: 'twenty, thirty, forty, fifty' } },
      {
        say: 'Between the tens, Arabic says the unit first, then وَ, “and,” then the ten. The digits are written the other way, ten first. Mind the difference.',
        board: {
          title: 'Units first',
          lines: [
            '٣٤   أَرْبَعَة وَثَلَاثُون   (four and thirty)',
            '٥٦   سِتَّة وَخَمْسُون   (six and fifty)',
            '٦٨   ثَمَانِيَة وَسِتُّون   (eight and sixty)',
            '٧٢   اِثْنَان وَسَبْعُون   (two and seventy)',
          ],
        },
      },
      { phrase: { text: 'أَرْبَعَة وَثَلَاثُون', say: 'arbaʿa wa-thalāthūn · AR-ba-ʿa wa-tha-laa-THOON', means: 'thirty-four' } },
      { speak: { text: 'سِتَّة وَخَمْسُون', say: 'sitta wa-khamsūn · SIT-ta wa-kham-SOON', means: 'fifty-six' } },
      { say: 'One small rule for prices. From eleven up, the thing counted is singular: عِشْرُون دِينَار, twenty dinar. Print may add a ـًا ending. Speech does not.' },
      {
        say: 'Compare the two rules side by side, so they stop being confusing. Three to ten gets the plural. Twenty and above gets the single word.',
        board: {
          title: 'The thing counted',
          lines: [
            'ثَلَاثَة دَنَانِير   3 dinars (plural)',
            'عَشَرَة دَنَانِير   10 dinars (plural)',
            'عِشْرُون دِينَار   20 dinars (singular)',
            'خَمْسَة وَأَرْبَعُون دِينَار   45 dinars',
          ],
        },
      },
      { phrase: { text: 'خَمْسَة وَأَرْبَعُون دِينَار', say: 'khamsa wa-arbaʿūn dīnār · KHAM-sa wa-ar-baʿ-OON dee-NAAR', means: 'forty-five dinars' } },
      { phrase: { text: 'سِتُّون دِينَار', say: 'sittūn dīnār · sit-TOON dee-NAAR', means: 'sixty dinars' } },
      { check: {
        ask: 'Which price is “sixty dinars”?',
        replies: ['سِتَّة دَنَانِير', 'سِتُّون دِينَار', 'سَبْعُون دِينَار', 'سِتُّون دَنَانِير'],
        right: 1,
        why: 'Sittūn is sixty, and above ten the thing counted is singular: dīnār. سِتَّة is six and سَبْعُون is seventy.',
      } },
      {
        say: 'Now the shop words for sums. الْمَجْمُوع is “the total.” الْبَاقِي is “the change,” what is left. And وَ is also the plus sign: five and three.',
        board: {
          title: 'Sums at the till',
          lines: [
            'الْمَجْمُوع   al-majmūʿ — the total',
            'الْبَاقِي   al-bāqī — the change, the rest',
            'كَمْ الْمَجْمُوع؟   What is the total?',
            'خَمْسَة وَثَلَاثَة = ثَمَانِيَة   5 + 3 = 8',
          ],
        },
      },
      { phrase: { text: 'كَمْ الْمَجْمُوع؟', say: 'kam al-majmūʿ · KAM al-maj-MOOʿ', means: 'What is the total?' } },
      { say: 'Numbers are the part of a market that has no tolerance for a guess. Take your time, and ask for مَرَّة ثَانِيَة whenever you need it.' },
      { speak: { text: 'خَمْسَة وَخَمْسُون', say: 'khamsa wa-khamsūn · KHAM-sa wa-kham-SOON', means: 'fifty-five' } },
      { say: 'Always say a number aloud before you pay for it. Your ear catches a wrong total faster than your eye does, and the seller sees you are careful.' },
      { say: 'Let us work one together on paper. Dates cost ٣٥ dinars and the coffee costs ٢٠. Read the digits, add, and say the answer. Then you do the next one.' },
      {
        solve: {
          title: 'The total at the stall',
          prompt: 'Abu Karim sells dates for ٣٥ dinars and coffee for ٢٠ dinars. You buy one of each. What is the total? Type it in ordinary digits.',
          answer: 55,
          unit: 'dinars',
          accept: ['٥٥'],
          hints: ['Read the digits first: ٣٥ is thirty-five and ٢٠ is twenty.', '35 + 20: add the tens, then the units.'],
          solution: '٣٥ = 35 and ٢٠ = 20. 35 + 20 = 55. In Arabic: خَمْسَة وَخَمْسُون دِينَار.',
          after: 'Fifty-five: خَمْسَة وَخَمْسُون. Say it aloud once.',
        },
      },
      {
        solve: {
          title: 'The change from a hundred',
          prompt: 'You pay with a ١٠٠ note for a bill of ٦٥ dinars. How much change should Abu Karim give you? Type it in ordinary digits.',
          answer: 35,
          unit: 'dinars',
          accept: ['٣٥'],
          hints: ['The note is a hundred: ١٠٠. The bill is ٦٥, sixty-five.', 'Change is what is left: 100 minus 65.'],
          solution: '100 − 65 = 35. Always count your change: الْبَاقِي خَمْسَة وَثَلَاثُون دِينَار.',
          after: 'Thirty-five back. Counting the change is a habit in every shop in the world.',
        },
      },
      { say: 'Two traps. A look-alike pair such as ٧ and ٨ can change a total by ten. And a heard number can be reversed: the unit comes first, the ten last.' },
      {
        lab: {
          title: 'The bill at the spice stall',
          at: 2,
          intro: 'Back to the spice stall. Abu Karim writes his bills in digits. Check them as he does.',
          steps: [
            { do: 'Read the first bill', see: 'He writes ٤٠ for saffron and ٢٥ for dates. “أَرْبَعُون وَخَمْسَة وَعِشْرُون,” he says. Forty and twenty-five.' },
            {
              do: 'Add it up',
              ask: 'What is the total of ٤٠ and ٢٥?',
              replies: ['٦٥', '٦٠', '٧٥'],
              right: 0,
              why: '40 + 25 = 65, sixty-five. ٦٥ has ٦ (six) and ٥ (five). Read each digit slowly: ٧ and ٨ are the pair most often mixed up.',
            },
            {
              do: 'Hear him say the total',
              ask: 'He calls out “ثَمَانِيَة وَسِتُّون.” Which number is it?',
              replies: ['٦٨', '٨٦', '٧٦'],
              right: 0,
              why: 'Units first: eight and sixty is 68. 86 would be six and eighty, sitta wa-thamānūn.',
            },
            { do: 'Hand over the money', see: 'You give him ٧٠ and take back ٢ dinars. “الْبَاقِي دِينَارَان,” he says, and you count them. Two dinars: the special ending.' },
          ],
          record: 'Write three bills of two items each in digits, add them, and say each total aloud in Arabic.',
          after: 'You read, added and said totals. That is a whole till exchange.',
        },
      },
      {
        listen: {
          text: 'سَبْعَة وَثَمَانُون',
          ask: 'You hear a price at the till. Which number is it?',
          replies: ['٨٧', '٧٨', '٧٠'],
          right: 0,
          why: 'Units first: seven and eighty is 87. Seventy-eight would be eight and seventy.',
        },
      },
      { say: 'Before the test of the day, a reminder. Digits run left to right, words right to left. Read the whole price, then say it, then add it.' },
      { translate: { ask: 'Write in Arabic or romanization: “thirty-four dinars.”', accept: [...arabic('أربعة وثلاثون دينار', 'أربعة وثلاثين دينار'), ...roman('arbaʿa wa-thalāth{ū|ī}n dīnār')], hint: 'four and thirty + dinar' } },
      { translate: { ask: 'Write in Arabic or romanization: “What is the total?”', accept: [...arabic('كم المجموع'), ...roman('kam al-majmūʿ', 'kam almajmūʿ')], hint: 'kam + al-majmūʿ' } },
      { check: {
        ask: 'You pay ٥٠ for a ٣٧ bill. Which is the change?',
        replies: ['١٠', '١٧', '١٣', '٨٧'],
        right: 2,
        why: '50 − 37 = 13, so ١٣. The mistake to avoid is adding: ٨٧ is what you get if you add the two.',
      } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you say 45 in Arabic, and what happens to the thing you count?',
          look: ['unit', 'first', 'وَ', 'singular', 'خَمْسَة', 'أَرْبَعُون'],
          model: 'The unit comes first, then وَ, then the ten: خَمْسَة وَأَرْبَعُون. From eleven up the thing counted is singular: دِينَار, not دَنَانِير.',
        },
      },
      { say: 'Next time: the market itself, with kilos, halves and friendly bargaining. Well done today.' },
    ],
    recap: [
      'The tens: عِشْرُون, ثَلَاثُون, أَرْبَعُون, خَمْسُون, سِتُّون, سَبْعُون, ثَمَانُون, تِسْعُون.',
      'In between, units first: ٦٨ is ثَمَانِيَة وَسِتُّون. The digits run the other way, ten first.',
      'Three to ten take a plural (ثَلَاثَة دَنَانِير). Twenty and up take the single word (عِشْرُون دِينَار).',
      'الْمَجْمُوع is the total and الْبَاقِي is the change. Always check the change.',
    ],
    words: [
      { term: 'أَرْبَعُون (arbaʿūn)', means: 'forty', say: 'ar-baʿ-OON' },
      { term: 'سِتُّون (sittūn)', means: 'sixty', say: 'sit-TOON' },
      { term: 'سَبْعُون (sabʿūn)', means: 'seventy', say: 'sab-ʿOON' },
      { term: 'ثَمَانُون (thamānūn)', means: 'eighty', say: 'tha-maa-NOON' },
      { term: 'تِسْعُون (tisʿūn)', means: 'ninety', say: 'tis-ʿOON' },
      { term: 'ثَلَاثُون (thalāthūn)', means: 'thirty', say: 'tha-laa-THOON' },
      { term: 'الْمَجْمُوع (al-majmūʿ)', means: 'the total', say: 'al-maj-MOOʿ' },
      { term: 'الْبَاقِي (al-bāqī)', means: 'the change, the rest', say: 'al-BAA-qee' },
      { term: 'كَمْ (kam)', means: 'how many, how much', say: 'KAM' },
      { term: 'فَاصِلَة (fāṣila)', means: 'a comma, a point', say: 'FAA-si-la' },
    ],
    homework: {
      deed: 'Read and add five real price lists in Arabic digits',
      how: '1. Find five real price lists with Arabic digits: a menu online, a photo of a shop sign, a flyer, a banknote chart. 2. For each, write two prices in ٠–٩ and add them. 3. Say each total aloud in Arabic, units first. 4. Keep the page with your five sums. You can check any sum with a calculator.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab103-7',
    title: 'Practice: the market, kilos and a fair price',
    minutes: 13,
    goals: [
      'Ask for a kilo, a half kilo or a quarter kilo of something',
      'Say you will take it with آخُذ, and ask for something cheaper',
      'Bargain politely and know when not to bargain at all',
    ],
    steps: [
      {
        say: 'Markets sell by weight. Today you learn to ask for an amount, say you will take it, and keep your manners when the price is a little high.',
        board: {
          title: 'ARAB 103 · Amounts',
          lines: [
            'كِيلُو   kīlū — a kilo',
            'نِصْف كِيلُو   niṣf kīlū — half a kilo',
            'رُبْع كِيلُو   rubʿ kīlū — a quarter kilo',
            'أُرِيد كِيلُو تَمْر   I want a kilo of dates',
          ],
        },
      },
      { say: 'Notice that you do not need a word for “of.” The amount sits first and the thing right after it: كِيلُو تَمْر, kilo dates. Easy to say.' },
      { phrase: { text: 'أُرِيد نِصْف كِيلُو قَهْوَة', say: 'urīd niṣf kīlū qahwa · oo-REED NISF KEE-loo QAH-wa', means: 'I want half a kilo of coffee' } },
      {
        say: 'Market prices are often per kilo. “The kilo is six dinars” is الْكِيلُو بِسِتَّة دَنَانِير. The bi- means “for,” as with the saffron.',
        board: {
          title: 'The price per kilo',
          lines: [
            'الْكِيلُو بِسِتَّة دَنَانِير   the kilo is six dinars',
            'بِكَمْ الْكِيلُو؟   How much is the kilo?',
            'آخُذ كِيلُو   I will take a kilo',
            'حَسَنًا   okay, fine',
          ],
        },
      },
      { phrase: { text: 'بِكَمْ الْكِيلُو؟', say: 'bikam al-kīlū · bi-KAM al-KEE-loo', means: 'How much is the kilo?' } },
      { say: 'And آخُذ means “I take.” It is the same melted hamza as آكُل: أَأْخُذ becomes آخُذ, two hamzas joined into one آ. You know the trick.' },
      { speak: { text: 'آخُذ كِيلُو', say: 'ākhudh kīlū · AA-khudh KEE-loo', means: 'I will take a kilo' } },
      { say: 'نِصْف is half and رُبْع is a quarter. The price is for the whole kilo, so work out your share before you say yes.' },
      { say: 'If the price is high, do not say “no.” Say it is a lot, with غَالِي كَثِير, “very expensive.” Then ask whether there is something cheap, with a smile.' },
      {
        say: 'شَيْء means “thing,” so هَلْ عِنْدَكُمْ شَيْء رَخِيص؟ is “Do you have anything cheap?” That is the polite way to ask. You know every other word.',
        board: {
          title: 'Too much? Ask nicely',
          lines: [
            'غَالِي كَثِير   very expensive',
            'هَلْ عِنْدَكُمْ شَيْء رَخِيص؟',
            'Do you have anything cheap?',
            'أَرْبَعَة دَنَانِير؟ حَسَنًا، آخُذ.',
          ],
        },
      },
      { speak: { text: 'غَالِي كَثِير', say: 'ghālī kathīr · GHAA-lee ka-THEER', means: 'Very expensive' } },
      { check: {
        ask: 'The seller says the kilo of dates is eight dinars. You want half a kilo. What is the price?',
        replies: ['ثَمَانِيَة دَنَانِير', 'أَرْبَعَة دَنَانِير', 'دِينَارَان', 'سِتَّة عَشَر دِينَار'],
        right: 1,
        why: 'Half of eight is four: arbaʿa danānīr. Eight is the whole kilo, and sixteen would be two kilos.',
      } },
      {
        say: 'A word about manners. Bargaining is a friendly game in many souks, not in shops with printed price tags. Watch the people around you first.',
        board: {
          title: 'Bargaining manners',
          lines: [
            'Smile, and greet first: مَرْحَبًا',
            'Ask the price before you say it is high.',
            'Do not insult the goods.',
            'If you say آخُذ, you buy it. A promise is a promise.',
            'Fixed price tags? Do not bargain.',
          ],
        },
      },
      { say: 'A fair price also matters to the seller, who may be earning a living from small coins. Pushing for the last cent is not a game to them. Be kind.' },
      { phrase: { text: 'حَسَنًا، آخُذ', say: 'ḥasanan, ākhudh · HA-sa-nan AA-khudh', means: 'Okay, I will take it' } },
      { say: 'When you do agree, say شُكْرًا, and the seller will answer عَفْوًا. The deal ends the way it began, with warmth. That is how regulars are made.' },
      { say: 'Before you bargain, learn what is normal. Ask a local, or watch two or three buyers first. What is rude in one place is a game in the next.' },
      { phrase: { text: 'هَلْ عِنْدَكُمْ شَيْء رَخِيص؟', say: 'hal ʿindakum shayʾ rakhīṣ · HAL ʿin-DA-kum SHAY-ʾ ra-KHEES', means: 'Do you have anything cheap?' } },
      {
        solve: {
          title: 'The market basket',
          prompt: 'Dates are ٦ dinars a kilo and coffee is ١٠ dinars a kilo. You buy 2 kilos of dates and half a kilo of coffee. What is the total? Type it in ordinary digits.',
          answer: 17,
          unit: 'dinars',
          accept: ['١٧'],
          hints: ['Two kilos of dates at 6 each: 2 × 6.', 'Half a kilo of coffee at 10 a kilo is 5.'],
          solution: 'Dates: 2 × 6 = 12. Coffee: half of 10 = 5. Total: 12 + 5 = 17 dinars: سَبْعَة عَشَر دِينَار.',
          after: 'Seventeen dinars. You can price a whole basket in your head now.',
        },
      },
      {
        lab: {
          title: 'Bargaining at the spice stall',
          at: 2,
          intro: 'Back to the spice stall. Abu Karim is in a good mood. Try a friendly bargain in Arabic, and mind your manners.',
          steps: [
            { do: 'Greet him and ask for coffee', see: 'You say “مَرْحَبًا! أُرِيد نِصْف كِيلُو قَهْوَة.” He smiles, scoops beans and weighs them on the brass scale.' },
            {
              do: 'Ask the price',
              ask: 'He tells you the kilo is ١٢ dinars. You want half a kilo. What do you owe?',
              replies: ['٦ dinars', '١٢ dinars', '٢٤ dinars'],
              right: 0,
              why: 'Half a kilo is half the price: 12 ÷ 2 = 6. Twelve is the whole kilo, and twenty-four is two kilos.',
            },
            {
              do: 'Say it is a lot',
              ask: 'Six is more than you planned. What do you say, kindly?',
              replies: ['غَالِي كَثِير! آخُذ', 'غَالِي كَثِير. هَلْ عِنْدَكُمْ شَيْء رَخِيص؟', 'لَا أُرِيد قَهْوَة أَبَدًا'],
              right: 1,
              why: 'The second says it is a lot and asks politely for another. The first says you will take it, and the third is rude.',
            },
            { do: 'Agree and pay', see: 'He pours a cheaper blend. “خَمْسَة دَنَانِير,” he says. You say “حَسَنًا، آخُذ. شُكْرًا,” and he answers “عَفْوًا.”' },
          ],
          record: 'Write a six-line bargain at a market. Use a kilo, a price, غَالِي كَثِير and آخُذ.',
          after: 'You bargained and stayed polite. Both of you walk away happy.',
        },
      },
      {
        listen: {
          text: 'آخُذ نِصْف كِيلُو',
          ask: 'A customer says this at the next stall. What does she say?',
          replies: ['She will take half a kilo', 'She wants a kilo', 'She asks the price'],
          right: 0,
          why: 'Ākhudh is “I take” and niṣf kīlū is half a kilo. She is buying half a kilo.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I want a kilo of dates.”', accept: [...arabic('أريد كيلو تمر'), ...roman('urīd kīlū tamr', 'urīd kīlo tamr', 'urīd kilo tamr')], hint: 'urīd + kilo + dates' } },
      { translate: { ask: 'Write in Arabic or romanization: “Very expensive!”', accept: [...arabic('غالي كثير'), ...roman('ghālī kathīr', 'ghali kathir')], hint: 'ghālī + very' } },
      { speak: { text: 'الْكِيلُو بِخَمْسَة دَنَانِير', say: 'al-kīlū bi-khamsa danānīr · al-KEE-loo bi-KHAM-sa da-naa-NEER', means: 'The kilo is five dinars' } },
      { check: {
        ask: 'You have said آخُذ to a seller. Then you find a cheaper stall. What is the polite thing to do?',
        replies: ['Walk away, since it was only a try', 'Buy it, because you gave your word', 'Ask for a refund in the market', 'Say it is غَالِي and leave'],
        right: 1,
        why: 'Saying ākhudh is a promise, so you buy. Ask about the price and look around before you say it.',
      } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what are three polite rules of bargaining, and when should you not bargain at all?',
          example: 'Greet first, ask the price, do not insult the goods, and if I say آخُذ I buy it. Never bargain where prices are printed.',
        },
      },
      { say: 'Next time: fixing broken Arabic. We take sentences with slips and mend them. Good work today.' },
    ],
    recap: [
      'Put the amount first, then the thing: كِيلُو تَمْر, نِصْف كِيلُو قَهْوَة, رُبْع كِيلُو.',
      'Price per kilo: الْكِيلُو بِسِتَّة دَنَانِير. Say you will take it with آخُذ, and agree with حَسَنًا.',
      'Too much? Say غَالِي كَثِير and ask هَلْ عِنْدَكُمْ شَيْء رَخِيص؟',
      'Bargain only where people do, and kindly. If you say آخُذ, you buy it.',
    ],
    words: [
      { term: 'كِيلُو (kīlū)', means: 'a kilo', say: 'KEE-loo' },
      { term: 'نِصْف (niṣf)', means: 'half', say: 'NISF' },
      { term: 'رُبْع (rubʿ)', means: 'a quarter', say: 'RUBʿ' },
      { term: 'آخُذ (ākhudh)', means: 'I take, I will take', say: 'AA-khudh' },
      { term: 'حَسَنًا (ḥasanan)', means: 'okay, fine', say: 'HA-sa-nan' },
      { term: 'كَثِير (kathīr)', means: 'very, much', say: 'ka-THEER' },
      { term: 'شَيْء (shayʾ)', means: 'a thing, anything', say: 'SHAY-ʾ' },
      { term: 'أَبَدًا (abadan)', means: 'never, at all', say: 'A-ba-dan' },
      { term: 'سُوق (sūq)', means: 'a market, a souk', say: 'SOOQ' },
    ],
    homework: {
      deed: 'Price a market basket in Arabic and say the order aloud',
      how: '1. Open an Arabic grocery or market page online, or use a flyer, and pick five foods with a price per kilo. 2. Write an order: a kilo, a half, a quarter of three of them. 3. Work out the total on paper and write it in Arabic digits. 4. Say the order aloud with أُرِيد and آخُذ, and record it. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab103-8',
    title: 'Practice: mending broken Arabic',
    minutes: 13,
    goals: [
      'Spot the common slips in sentences about ordering, prices and having',
      'Mend each slip and say why, using the ten-second check',
      'Keep an error log so a slip does not come back twice',
    ],
    steps: [
      {
        say: 'Everyone who learns a language makes slips, and good learners find them quickly. Today we collect the slips of the whole class and mend each one.',
        board: {
          title: 'ARAB 103 · Mending slips',
          lines: [
            'Read it. Who? What? How many?',
            'Test it against the rule you know.',
            'Mend it. Say the mended one aloud.',
            'Write the slip in your error log.',
          ],
        },
      },
      { say: 'We start with the slips of the four lessons of unit one. A slip is not a failure. It is a map of the spots where you need a little more practice.' },
      {
        say: 'Slip one is the gender of “this.” Learners say هَذَا for everything. A word that ends in ة is usually feminine and needs هَذِهِ.',
        board: {
          title: 'This (masculine) and this (feminine)',
          lines: [
            'بِكَمْ هَذِهِ؟  ✓   (قَهْوَة, ة)',
            'بِكَمْ هَذَا؟  ✗   for a coffee',
            'بِكَمْ هَذَا؟  ✓   (خُبْز, تَمْر)',
            'Check the word’s ending before you point.',
          ],
        },
      },
      { phrase: { text: 'بِكَمْ هَذِهِ؟', say: 'bikam hādhihi · bi-KAM HAA-dhi-hi', means: 'How much is this one? (feminine)' } },
      { check: {
        ask: 'You point at a bag of coffee (قَهْوَة) and want the price. Which question is right?',
        replies: ['بِكَمْ هَذَا؟', 'بِكَمْ هَذِهِ؟', 'هَلْ هَذِهِ؟', 'مُمْكِن هَذَا؟'],
        right: 1,
        why: 'Qahwa ends in ة, so it is feminine: bikam hādhihi? Hādhā is for a masculine thing such as تَمْر.',
      } },
      {
        say: 'Slip two is mixing up “I do not want” and “I do not have.” Both are negatives, but they use different words. Do not let them swap.',
        board: {
          title: 'Two kinds of no',
          lines: [
            'لَا أُرِيد سُكَّر   I do not want sugar',
            'لَيْسَ عِنْدِي سُكَّر   I have no sugar',
            'لَا goes before a verb.',
            'لَيْسَ goes before عِنْد.',
          ],
        },
      },
      { speak: { text: 'لَيْسَ عِنْدِي سُكَّر', say: 'laysa ʿindī sukkar · LAY-sa ʿIN-dee SUK-kar', means: 'I have no sugar' } },
      { say: 'Slip three is the number. Three to ten take the plural, twenty and up the single word, and one and two their own forms. Check which you need.' },
      {
        say: 'Slip four hides in questions. The word هَلْ opens a yes-or-no question. Do not say it twice, and do not use it with بِكَمْ. Look at the pairs.',
        board: {
          title: 'Questions that go wrong',
          lines: [
            'هَلْ عِنْدَكَ مَاء؟  ✓   Do you have water?',
            'هَلْ بِكَمْ هَذَا؟  ✗   no هَلْ before بِكَمْ',
            'بِكَمْ هَذَا؟  ✓   How much is this?',
            'هَلْ تُرِيد شَاي؟  ✓   Do you want tea?',
          ],
        },
      },
      { phrase: { text: 'مَا عِنْدِي سُكَّر', say: 'mā ʿindī sukkar · MAA ʿIN-dee SUK-kar', means: 'I have no sugar (in speech)' } },
      { say: 'Mā ʿindī is what you will hear most in shops, so recognize it. Laysa ʿindī is the form in books and signs. Both mean the same thing.' },
      { phrase: { text: 'هَلْ تُرِيد شَاي؟', say: 'hal turīd shāy · HAL tu-REED SHAAY', means: 'Do you want tea?' } },
      { speak: { text: 'مُمْكِن الْحِسَاب، مِنْ فَضْلِكَ؟', say: 'mumkin al-ḥisāb, min faḍlak · MUM-kin al-hi-SAAB min FAD-lak', means: 'Could I have the bill, please?' } },
      { check: {
        ask: 'Which sentence has a slip?',
        replies: ['هَلْ عِنْدَكُمْ غُرْفَة؟', 'ثَلَاثَة دِينَار', 'لَيْسَ عِنْدِي سُكَّر', 'خَمْسُون دِينَار'],
        right: 1,
        why: 'Three takes the plural: ثَلَاثَة دَنَانِير. Fifty takes the single word, so the last one is right, and the others are fine.',
      } },
      { phrase: { text: 'ثَلَاثَة دَنَانِير', say: 'thalātha danānīr · tha-LAA-tha da-naa-NEER', means: 'three dinars' } },
      { say: 'Mending also means saying the right form three times, slowly, out loud. The mouth learns what the eye has only seen once.' },
      { say: 'Slips happen under pressure, so slow down. A learner who takes two seconds to say a price correctly sounds better than one who rushes and is wrong.' },
      { speak: { text: 'مَرَّة ثَانِيَة، مِنْ فَضْلِكَ', say: 'marra thāniya, min faḍlak · MAR-ra thaa-NI-ya min FAD-lak', means: 'Once more, please' } },
      { say: 'Now it is your turn. At the demonstration table I have six sentences from a student’s dialogue. Mend them one at a time, using the check.' },
      {
        lab: {
          title: 'The slips in a student’s dialogue',
          at: 0,
          intro: 'Come to the demonstration table. I have a student’s café dialogue with some slips. You will be the teacher.',
          steps: [
            { do: 'Read the dialogue', see: 'It begins “مَرْحَبًا! أُرِيد قَهْوَة, مِنْ فَضْلِكَ.” You check the verb and the please. Both are right.' },
            {
              do: 'Check the price question',
              ask: 'The student asks, pointing at a cup: “بِكَمْ هَذَا؟” The word is قَهْوَة. Is it right?',
              replies: ['No: it should be بِكَمْ هَذِهِ؟', 'Yes, it is right', 'No: it needs هَلْ'],
              right: 0,
              why: 'Qahwa is feminine, so the question needs hādhihi: bikam hādhihi? Hal is not used with bikam.',
            },
            {
              do: 'Check the answer',
              ask: 'The waiter says “خَمْسَة دِينَار.” What is the slip?',
              replies: ['It needs the plural: خَمْسَة دَنَانِير', 'Nothing, it is right', 'It should be خَمْسُون'],
              right: 0,
              why: 'Five takes the plural: khamsa danānīr. Khamsūn would be fifty, a different price.',
            },
            {
              do: 'Check the last line',
              ask: 'The student says “لَا عِنْدِي سُكَّر” meaning “I have no sugar.” What is the mend?',
              replies: ['لَيْسَ عِنْدِي سُكَّر', 'لَا أُرِيد سُكَّر', 'هَلْ عِنْدِي سُكَّر؟'],
              right: 0,
              why: 'Not having uses laysa or mā: laysa ʿindī sukkar. لَا أُرِيد says you do not want it.',
            },
            { do: 'Mark the paper', see: 'You circle three slips and write the mend above each. I smile: “Three slips, three mends. Now put them in your error log.”' },
          ],
          record: 'Write each slip, its mend and the rule in one line, as your first error-log entries.',
          after: 'You found them by method. A teacher’s eye is just a habit.',
        },
      },
      {
        say: 'An error log is a plain list: the slip, the mend and the rule. Read it before a chat. In a month it is your best textbook, because it is about you.',
        board: {
          title: 'An error-log line',
          lines: [
            'Slip:  بِكَمْ هَذَا؟ for a coffee',
            'Mend:  بِكَمْ هَذِهِ؟',
            'Rule:  ة at the end → feminine → هَذِهِ',
            'Date and a tick when I get it right three times.',
          ],
        },
      },
      {
        listen: {
          text: 'لَيْسَ عِنْدِي شَاي',
          ask: 'A shopkeeper says this to you. What does it mean?',
          replies: ['He has no tea', 'He wants tea', 'The tea is expensive'],
          right: 0,
          why: 'Laysa ʿindī is “I do not have,” and shāy is tea. He has none today.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “How much is this one?” (a coffee)', accept: [...arabic('بكم هذه'), ...roman('bikam hādhihi', 'bikam hadhihi', 'bikam hathihi')], hint: 'bikam + the feminine this' } },
      { translate: { ask: 'Write in Arabic or romanization: “I do not have sugar.”', accept: [...arabic('ليس عندي سكر', 'ما عندي سكر'), ...roman('laysa ʿindī suk{k|}ar', 'mā ʿindī suk{k|}ar')], hint: 'laysa + ʿindī + sugar' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between لَا أُرِيد سُكَّر and لَيْسَ عِنْدِي سُكَّر?',
          look: ['want', 'have', 'لَا', 'لَيْسَ', 'عِنْدِي'],
          model: 'The first says I do not want sugar, with لَا before a verb. The second says I do not have sugar, with لَيْسَ before عِنْد.',
        },
      },
      { say: 'Next unit you leave the classroom and use all this the way people use it for work: at a hotel desk, a restaurant and a till. Excellent work today.' },
    ],
    recap: [
      'Check the ending: a word with ة is usually feminine, so ask بِكَمْ هَذِهِ؟',
      'Two kinds of no: لَا أُرِيد (I do not want) and لَيْسَ عِنْدِي (I do not have).',
      'Three to ten take the plural, twenty and up the single word. Do not put هَلْ before بِكَمْ.',
      'Keep an error log: the slip, the mend, the rule. Read it before you speak.',
    ],
    words: [
      { term: 'خَطَأ (khaṭaʾ)', means: 'a mistake', say: 'KHA-ṭa-ʾ' },
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct, right', say: 'sa-HEEH' },
      { term: 'غَلَط (ghalaṭ)', means: 'wrong, a mistake', say: 'GHA-laṭ' },
      { term: 'مَرَّة ثَانِيَة (marra thāniya)', means: 'once more', say: 'MAR-ra thaa-NI-ya' },
      { term: 'هَذِهِ (hādhihi)', means: 'this (feminine)', say: 'HAA-dhi-hi' },
      { term: 'لَيْسَ (laysa)', means: 'is not · do not have', say: 'LAY-sa' },
      { term: 'مَا (mā)', means: 'not (in speech, with عِنْد)', say: 'MAA' },
      { term: 'هَلْ (hal)', means: 'a yes-or-no question', say: 'HAL' },
    ],
    homework: {
      deed: 'Start an error log and mend six slips in your own Arabic',
      how: '1. Open your sentences from the last three lessons. 2. Find six slips, using the ten-second check and the rules from today. 3. Write them in a log: the slip, the mend, the rule, the date. 4. Say each mended sentence aloud once. Keep the log: you will add to it in the project.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab103-9',
    title: 'On the job: checking a guest in at the hotel desk',
    minutes: 14,
    goals: [
      'Greet a guest, ask the name and ask whether there is a reservation',
      'Ask for the passport, say the nights and give the room and key',
      'Write a short handoff note for the next clerk',
    ],
    steps: [
      {
        say: 'Unit three is about work. Today you work a hotel front desk. A guest walks in, you check him in, and at the end of the shift you leave a note.',
        board: {
          title: 'ARAB 103 · The front desk',
          lines: [
            '1  Greet:  أَهْلًا وَسَهْلًا',
            '2  Name:  مَا اسْمُكَ؟',
            '3  Booking:  هَلْ عِنْدَكَ حَجْز؟',
            '4  Passport, nights, room, key',
            '5  A note for the next clerk',
          ],
        },
      },
      { say: 'Two documents run a check-in. The booking confirmation lists the guest’s name, the dates and the nights. The passport shows who he is.' },
      { say: 'The clerk’s first job is to match them: is the name on the passport the name on the booking? Everything else follows from that.' },
      { phrase: { text: 'مَا اسْمُكَ؟', say: 'mā ismuk · MAA IS-muk', means: 'What is your name? (to a man)' } },
      { phrase: { text: 'هَلْ عِنْدَكَ حَجْز؟', say: 'hal ʿindak ḥajz · HAL ʿIN-dak HAJZ', means: 'Do you have a reservation?' } },
      {
        say: 'حَجْز is a booking. The passport is جَوَاز السَّفَر. You will meet that two-word pattern properly in ARAB 104, so for now learn it as a set phrase.',
        board: {
          title: 'The documents',
          lines: [
            'حَجْز   ḥajz — a reservation',
            'جَوَاز السَّفَر   jawāz as-safar — a passport',
            'جَوَاز السَّفَر، مِنْ فَضْلِكَ',
            'Passport, please.',
          ],
        },
      },
      { phrase: { text: 'جَوَاز السَّفَر، مِنْ فَضْلِكَ', say: 'jawāz as-safar, min faḍlak · ja-WAAZ as-SA-far min FAD-lak', means: 'Passport, please' } },
      {
        say: 'Now the stay. Days are أَيَّام, the plural of يَوْم. You know the numbers, so you can say how long. Two nights has its own ending, like two dinars.',
        board: {
          title: 'How long?',
          lines: [
            '٣ أَيَّام   thalātha ayyām — three days',
            'لَيْلَة وَاحِدَة   one night',
            'لَيْلَتَان   laylatān — two nights',
            'ثَلَاثَة أَيَّام، مِنْ فَضْلِكَ؟',
          ],
        },
      },
      { speak: { text: 'ثَلَاثَة أَيَّام', say: 'thalātha ayyām · tha-LAA-tha ay-YAAM', means: 'three days' } },
      {
        say: 'Last, the room and the key. Read a room number a digit at a time to confirm it: 214 is two, one, four. A front desk is full of هَذَا and تَفَضَّل.',
        board: {
          title: 'The room and the key',
          lines: [
            'الْغُرْفَة رَقْم ٢١٤   room number 214',
            'اِثْنَان، وَاحِد، أَرْبَعَة   two, one, four',
            'تَفَضَّل، هَذَا الْمِفْتَاح   Here is the key.',
            'هَلْ عِنْدَكُمْ وَاي فَاي؟   Do you have wifi?',
          ],
        },
      },
      { speak: { text: 'اِثْنَان، وَاحِد، أَرْبَعَة', say: 'ithnān, wāḥid, arbaʿa · ith-NAAN WAA-hid AR-ba-ʿa', means: 'two, one, four (room 214)' } },
      { phrase: { text: 'تَفَضَّل، هَذَا الْمِفْتَاح', say: 'tafaḍḍal, hādhā al-miftāḥ · ta-FAD-dal HAA-dhaa al-mif-TAAH', means: 'Here you are, this is the key' } },
      { speak: { text: 'أَهْلًا وَسَهْلًا، مَا اسْمُكَ؟', say: 'ahlan wa-sahlan, mā ismuk · AH-lan wa-SAH-lan MAA IS-muk', means: 'Welcome! What is your name?' } },
      { say: 'Say the whole greeting with a smile: it is the first thing a guest hears. A warm voice does half of a clerk’s work before he opens the booking.' },
      { say: 'A safety habit from the trade: do not say a guest’s room number out loud in the lobby. Write it on the key sleeve and slide it across the desk.' },
      { say: 'Guest privacy matters too. A passport is for registering the guest, and nothing else. Do not read out a name or a number to anyone who asks.' },
      { check: {
        ask: 'A man walks up to the desk. Which question asks whether he has a booking?',
        replies: ['مَا اسْمُكَ؟', 'هَلْ عِنْدَكَ حَجْز؟', 'تَفَضَّل، هَذَا الْمِفْتَاح', 'بِكَمْ هَذَا؟'],
        right: 1,
        why: 'Hal ʿindak ḥajz? is “Do you have a reservation?” The first asks his name, the third gives the key, the last asks a price.',
      } },
      {
        lab: {
          title: 'A check-in at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I am the guest, and you are the clerk. Use the order of a real check-in.',
          steps: [
            { do: 'Greet the guest', see: 'I step up with a small bag. You say “أَهْلًا وَسَهْلًا!” and I answer “مَرْحَبًا.” A warm start.' },
            {
              do: 'Ask for the booking',
              ask: 'Which question do you ask first?',
              replies: ['هَلْ عِنْدَكَ حَجْز؟', 'بِكَمْ هَذَا؟', 'أُرِيد غُرْفَة'],
              right: 0,
              why: 'Hal ʿindak ḥajz? finds the booking. بِكَمْ is a price question, and أُرِيد غُرْفَة is what a guest would say.',
            },
            { do: 'Ask for the passport', see: 'I say “نَعَم، عِنْدِي حَجْز.” You say “جَوَاز السَّفَر، مِنْ فَضْلِكَ.” I hand it over, and you match the name to the booking.' },
            {
              do: 'Hear the stay',
              ask: 'I say “ثَلَاثَة أَيَّام.” How long is the stay?',
              replies: ['Three days', 'Two nights', 'One week'],
              right: 0,
              why: 'Thalātha is three and ayyām is days. Two nights would be laylatān.',
            },
            { do: 'Hand over the key', see: 'You write 214 on the sleeve and say “تَفَضَّل، هَذَا الْمِفْتَاح.” I answer “شُكْرًا,” and you say “عَفْوًا.”' },
          ],
          record: 'Write the whole check-in as a dialogue of eight lines, with the guest’s lines too.',
          after: 'You matched the papers, said the stay, handed over the key and protected the room number. That is a front desk.',
        },
      },
      {
        say: 'Your last job is the handoff. The next clerk was not there, so a note says what happened and what is still open. Short, plain, in English or Arabic.',
        board: {
          title: 'A handoff note',
          lines: [
            'Room 214, Mr. Hassan, 3 nights (٣ أَيَّام).',
            'Booking and passport matched.',
            'Key given, wifi told.',
            'Open: guest asked for a late check-out.',
          ],
        },
      },
      {
        listen: {
          text: 'جَوَاز السَّفَر، مِنْ فَضْلِكَ',
          ask: 'The clerk at the next desk says this to a guest. What does he ask for?',
          replies: ['The passport', 'The key', 'The bill'],
          right: 0,
          why: 'Jawāz as-safar is the passport, and min faḍlak is “please.” He is asking for the passport.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Do you have a reservation?” (to a man)', accept: [...arabic('هل عندك حجز'), ...roman('hal ʿindak ḥajz', 'hal ʿindak hajz')], hint: 'hal + ʿindak + booking' } },
      { translate: { ask: 'Write in Arabic or romanization: “Three days.”', accept: [...arabic('ثلاثة أيام'), ...roman('thalātha ayyām', 'thalatha ayyam')], hint: 'three + days' } },
      { say: 'If a guest asks for something you cannot say, smile and ask مَرَّة ثَانِيَة. If it is still unclear, a colleague who speaks Arabic is next.' },
      { check: {
        ask: 'What should a clerk do with a guest’s room number in a busy lobby?',
        replies: ['Say it loudly so the guest hears', 'Write it on the key sleeve', 'Say it to the next guest as a tip', 'Post it on the door'],
        right: 1,
        why: 'Anyone nearby can hear a room number, so write it and slide it across. Guests’ rooms are their private space.',
      } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five steps of a check-in in order, with the Arabic question or phrase for each.',
          example: 'Greet: أَهْلًا وَسَهْلًا. Name: مَا اسْمُكَ؟ Booking: هَلْ عِنْدَكَ حَجْز؟ Passport: جَوَاز السَّفَر، مِنْ فَضْلِكَ. Key: تَفَضَّل.',
        },
      },
      { say: 'Next time: a restaurant, where the stakes are higher, because a kitchen order can include an allergy. Good work today.' },
    ],
    recap: [
      'A check-in runs in order: greet, ask the name, find the booking, ask for the passport, give the room and key.',
      'Key phrases: هَلْ عِنْدَكَ حَجْز؟ and جَوَاز السَّفَر، مِنْ فَضْلِكَ. Days are أَيَّام, two nights is لَيْلَتَان.',
      'Confirm a room number a digit at a time, and write it down instead of saying it aloud.',
      'End the shift with a short handoff note: room, nights, what was given, what is still open.',
    ],
    words: [
      { term: 'حَجْز (ḥajz)', means: 'a reservation', say: 'HAJZ' },
      { term: 'جَوَاز السَّفَر (jawāz as-safar)', means: 'a passport', say: 'ja-WAAZ as-SA-far' },
      { term: 'مَا اسْمُكَ؟ (mā ismuk)', means: 'What is your name? (man)', say: 'MAA IS-muk' },
      { term: 'أَيَّام (ayyām)', means: 'days', say: 'ay-YAAM' },
      { term: 'لَيْلَة (layla)', means: 'a night', say: 'LAY-la' },
      { term: 'رَقْم (raqm)', means: 'a number', say: 'RAQM' },
      { term: 'مِفْتَاح (miftāḥ)', means: 'a key', say: 'mif-TAAH' },
      { term: 'ضَيْف (ḍayf)', means: 'a guest', say: 'DAYF' },
      { term: 'وَاي فَاي (wāy fāy)', means: 'wifi', say: 'WAAY FAAY' },
    ],
    homework: {
      deed: 'Write and record a hotel check-in dialogue with a handoff note',
      how: '1. Find a hotel booking confirmation (a sample image online is best; if it is your own, do not copy the card number or the booking code) and list its name, dates and nights. 2. Write an eight-line check-in in Arabic with هَلْ عِنْدَكَ حَجْز؟ and جَوَاز السَّفَر. 3. Act both parts aloud and record 30 seconds. 4. Write a four-line handoff note. Save the dialogue, recording and note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab103-10',
    title: 'On the job: the restaurant, the menu and allergies',
    minutes: 14,
    goals: [
      'Take a table’s order in Arabic and read the common dishes on a menu',
      'Ask about an allergy and pass it to the kitchen without guessing',
      'Write a kitchen ticket that is clear and complete',
    ],
    steps: [
      {
        say: 'A restaurant is the other great place for your Arabic. You will take an order, and learn the one question that matters most: allergies.',
        board: {
          title: 'ARAB 103 · The restaurant',
          lines: [
            'قَائِمَة الطَّعَام   the menu',
            'مَاذَا تُرِيد؟   What do you want?',
            'هَلْ عِنْدَكَ حَسَاسِيَّة؟   Any allergy?',
            'الْحِسَاب، مِنْ فَضْلِكَ   The bill, please',
          ],
        },
      },
      { say: 'A server takes the order, tells the kitchen and brings the bill. Arabic gives you the words for the first and last. You know مَاذَا تُرِيد؟' },
      {
        say: 'Here are dishes you will see on almost any Middle Eastern menu. Read the Arabic first, then the sound. Some are words English borrowed whole.',
        board: {
          title: 'On the menu',
          lines: [
            'دَجَاج chicken · لَحْم meat · سَمَك fish',
            'أَرُزّ rice · سَلَطَة salad · خُبْز bread',
            'حُمُّص hummus · فَلَافِل falafel',
            'مَاء water · عَصِير juice · شَاي tea',
          ],
        },
      },
      { phrase: { text: 'أُرِيد دَجَاج وَأَرُزّ', say: 'urīd dajāj wa-aruzz · oo-REED da-JAAJ wa-A-ruzz', means: 'I want chicken and rice' } },
      { phrase: { text: 'مَاذَا تُرِيد؟', say: 'mādhā turīd · MAA-dha tu-REED', means: 'What do you want? (to a man)' } },
      { say: 'Say the order back to the guest before you leave the table. It costs ten seconds, and it catches most mistakes before they reach the kitchen.' },
      { speak: { text: 'سَلَطَة وَحُمُّص، مِنْ فَضْلِكَ', say: 'salaṭa wa-ḥummuṣ, min faḍlak · sa-LA-ṭa wa-HUM-muṣ min FAD-lak', means: 'Salad and hummus, please' } },
      {
        say: 'Diets come up all the time. You know لَا and آكُل, “I eat.” So لَا آكُل لَحْم is “I do not eat meat.” A vegetarian man says أَنَا نَبَاتِي.',
        board: {
          title: 'What a guest does not eat',
          lines: [
            'لَا آكُل لَحْم   I do not eat meat',
            'لَا آكُل سَمَك   I do not eat fish',
            'أَنَا نَبَاتِي   I am vegetarian (man)',
            'أَنَا نَبَاتِيَّة   (woman)',
          ],
        },
      },
      { speak: { text: 'لَا آكُل لَحْم', say: 'lā ākul laḥm · LAA AA-kul LAHM', means: 'I do not eat meat' } },
      {
        say: 'Now the serious one: an allergy can put a person in hospital. Ask هَلْ عِنْدَكَ حَسَاسِيَّة؟ and a guest answers with مِنَ, “from,” and the food.',
        board: {
          title: 'An allergy',
          lines: [
            'هَلْ عِنْدَكَ حَسَاسِيَّة؟   Any allergy?',
            'عِنْدِي حَسَاسِيَّة مِنَ الْحَلِيب',
            'I am allergic to milk.',
            'الْفُول السُّودَانِي   peanuts',
          ],
        },
      },
      { phrase: { text: 'عِنْدِي حَسَاسِيَّة مِنَ الْحَلِيب', say: 'ʿindī ḥasāsiyya mina l-ḥalīb · ʿIN-dee ha-saa-SEE-ya mi-nal-ha-LEEB', means: 'I am allergic to milk' } },
      { speak: { text: 'أَنَا نَبَاتِي', say: 'anā nabātī · a-NAA na-BAA-tee', means: 'I am vegetarian' } },
      { phrase: { text: 'هَلْ عِنْدَكَ حَسَاسِيَّة؟', say: 'hal ʿindak ḥasāsiyya · HAL ʿIN-dak ha-saa-SEE-ya', means: 'Do you have an allergy?' } },
      { say: 'Tipping customs differ from country to country, so check what is normal where you work. The bill is the same everywhere: الْحِسَاب, please.' },
      { say: 'Ask politely and say thank you at the end: شُكْرًا. A guest who feels looked after is more patient when a dish takes time.' },
      { say: 'The rule is simple. If a guest names an allergy, you tell the kitchen, word for word. You never say “I think it is fine.” You ask the cook.' },
      { check: {
        ask: 'A guest says “أَنَا نَبَاتِي.” What does he not eat?',
        replies: ['Meat and usually fish', 'Bread', 'Rice', 'Salad'],
        right: 0,
        why: 'Nabātī means vegetarian: no meat. Ask about fish and eggs, as people differ. Never assume.',
      } },
      { say: 'In the U.S., nine foods are the major allergens: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy and sesame. Know them. Kitchens do.' },
      {
        solve: {
          title: 'Adding a table’s bill',
          prompt: 'A table orders two chicken plates at ١٤ dinars each and one salad at ٦ dinars. What is the total? Type it in ordinary digits.',
          answer: 34,
          unit: 'dinars',
          accept: ['٣٤'],
          hints: ['Two chicken plates at 14 each: 2 × 14.', 'Then add the salad: 28 + 6.'],
          solution: '2 × 14 = 28. Add the salad: 28 + 6 = 34 dinars: أَرْبَعَة وَثَلَاثُون دِينَار.',
          after: 'Thirty-four. You can read the menu and the bill.',
        },
      },
      { check: {
        ask: 'A guest says “عِنْدِي حَسَاسِيَّة مِنَ الْحَلِيب.” What is the right thing to do?',
        replies: ['Tell the kitchen: milk allergy', 'Ask if it is a small allergy', 'Take the milk off the plate yourself', 'Say nothing, since milk is common'],
        right: 0,
        why: 'The kitchen must know exactly. You never decide for the guest or the cook, and you never guess.',
      } },
      {
        lab: {
          title: 'Taking an order at the spice stall',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim is a guest at the café today, and you are the server. Take his order safely.',
          steps: [
            { do: 'Greet and offer the menu', see: 'You say “أَهْلًا وَسَهْلًا. تَفَضَّل.” and hand him the menu. He studies it with a smile.' },
            {
              do: 'Ask what he wants',
              ask: 'Which question asks for his order?',
              replies: ['مَاذَا تُرِيد؟', 'هَلْ عِنْدَكَ حَجْز؟', 'بِكَمْ هَذَا؟'],
              right: 0,
              why: 'Mādhā turīd? is “What do you want?” Hal ʿindak ḥajz? asks about a booking, and bikam hādhā? asks a price.',
            },
            { do: 'Hear his order', see: '“سَمَك وَأَرُزّ وَسَلَطَة.” You write fish, rice and salad. “وَلَا آكُل لَحْم,” he adds: no meat, which you note.' },
            {
              do: 'Ask about allergies',
              ask: 'He says “عِنْدِي حَسَاسِيَّة مِنَ الْفُول السُّودَانِي.” What do you write on the ticket?',
              replies: ['Peanut allergy', 'Prefers no meat', 'Likes fish'],
              right: 0,
              why: 'Al-fūl as-sūdānī is peanuts, and ḥasāsiyya is allergy. Write it in capitals and tell the cook in person.',
            },
            { do: 'Say it back', see: 'You say “سَمَك وَأَرُزّ وَسَلَطَة، بِدُون لَحْم.” He nods: “صَحِيح.” You thank him: “شُكْرًا.”' },
          ],
          record: 'Write the ticket you would hand the kitchen for his table.',
          after: 'You took the order, caught the allergy and said it back. That is how a safe server works.',
        },
      },
      {
        say: 'A kitchen ticket is the result. It must be clear to a tired cook at a busy hour: table, dishes, changes, and the allergy at the top in capitals.',
        board: {
          title: 'A kitchen ticket',
          lines: [
            'TABLE 4',
            '*** ALLERGY: PEANUTS ***',
            '1 fish · 1 rice · 1 salad',
            'No meat (guest does not eat meat)',
            'Told the cook in person: yes',
          ],
        },
      },
      {
        listen: {
          text: 'لَا آكُل سَمَك',
          ask: 'A guest says this when you offer the menu. What does he mean?',
          replies: ['He does not eat fish', 'He wants fish', 'He has a fish allergy'],
          right: 0,
          why: 'Lā ākul is “I do not eat.” A reason such as an allergy would use ḥasāsiyya. Both matter, so you ask.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I do not eat meat.”', accept: [...arabic('لا آكل لحم', 'لا اكل لحم'), ...roman('lā ākul laḥm', 'la akul lahm', 'lā ākul lahm')], hint: 'lā + ākul + meat' } },
      { translate: { ask: 'Write in Arabic or romanization: “Do you have an allergy?” (to a man)', accept: [...arabic('هل عندك حساسية'), ...roman('hal ʿindak ḥasāsiyya', 'hal ʿindak hasasiyya')], hint: 'hal + ʿindak + allergy' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what do you do when a guest names an allergy, and why?',
          look: ['kitchen', 'allergy', 'cook', 'guess', 'ticket'],
          model: 'I write the allergy at the top of the ticket and tell the cook in person. I never guess whether a dish is safe, because an allergy can be serious.',
        },
      },
      { say: 'Next time: money. Receipts, currencies and an expense report. Well done today.' },
    ],
    recap: [
      'A server takes the order, tells the kitchen and brings the bill: مَاذَا تُرِيد؟ and الْحِسَاب، مِنْ فَضْلِكَ.',
      'Common dishes: دَجَاج, لَحْم, سَمَك, أَرُزّ, سَلَطَة, حُمُّص, فَلَافِل. A diet: لَا آكُل لَحْم.',
      'Allergy: هَلْ عِنْدَكَ حَسَاسِيَّة؟ and عِنْدِي حَسَاسِيَّة مِنَ … Tell the kitchen word for word.',
      'A kitchen ticket lists the table, the dishes, the changes, and the allergy in capitals at the top.',
    ],
    words: [
      { term: 'قَائِمَة الطَّعَام (qāʾimat aṭ-ṭaʿām)', means: 'the menu', say: 'QAA-i-mat aṭ-ṭa-ʿAAM' },
      { term: 'دَجَاج (dajāj)', means: 'chicken', say: 'da-JAAJ' },
      { term: 'لَحْم (laḥm)', means: 'meat', say: 'LAHM' },
      { term: 'سَمَك (samak)', means: 'fish', say: 'SA-mak' },
      { term: 'أَرُزّ (aruzz)', means: 'rice', say: 'A-ruzz' },
      { term: 'سَلَطَة (salaṭa)', means: 'salad', say: 'sa-LA-ṭa' },
      { term: 'حُمُّص (ḥummuṣ)', means: 'hummus, chickpeas', say: 'HUM-muṣ' },
      { term: 'حَسَاسِيَّة (ḥasāsiyya)', means: 'an allergy', say: 'ha-saa-SEE-ya' },
      { term: 'نَبَاتِي (nabātī)', means: 'vegetarian (man)', say: 'na-BAA-tee' },
      { term: 'مِنَ (mina)', means: 'from', say: 'MI-na' },
    ],
    homework: {
      deed: 'Take a pretend order in Arabic and write the kitchen ticket',
      how: '1. Find an Arabic restaurant menu online and pick six dishes. 2. Write a dialogue: the server greets, asks مَاذَا تُرِيد؟ and asks about allergies; the guest orders and names one allergy. 3. Act it aloud and record it. 4. Write the kitchen ticket with the allergy in capitals at the top. Save the ticket and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab103-11',
    title: 'On the job: receipts, currencies and an expense report',
    minutes: 14,
    goals: [
      'Ask for a receipt, ask “cash or card?” and answer it',
      'Convert prices with a given rate and check a receipt’s total',
      'Write a short, honest expense report for a manager',
    ],
    steps: [
      {
        say: 'Anyone who travels for work meets the same task: pay, keep the receipt, and report what was spent. Today you do all three, with Arabic at the till.',
        board: {
          title: 'ARAB 103 · Money at work',
          lines: [
            'فَاتُورَة   fātūra — a bill, a receipt',
            'نَقْدًا   naqdan — in cash',
            'بِطَاقَة   biṭāqa — a card',
            'مَا سِعْر الدِّينَار الْيَوْم؟   today’s rate?',
          ],
        },
      },
      { say: 'At the till you will hear نَقْدًا أَوْ بِطَاقَة؟ That is “cash or card?” The little word أَوْ is “or.” You answer with one word, then مِنْ فَضْلِكَ.' },
      { phrase: { text: 'نَقْدًا أَوْ بِطَاقَة؟', say: 'naqdan aw biṭāqa · NAQ-dan AW bi-TAA-qa', means: 'Cash or card?' } },
      { speak: { text: 'بِطَاقَة، مِنْ فَضْلِكَ', say: 'biṭāqa, min faḍlak · bi-TAA-qa min FAD-lak', means: 'Card, please' } },
      {
        say: 'You will want the receipt, because your manager will. Use مُمْكِن, which you know, and فَاتُورَة. A receipt is also your proof if a total is wrong.',
        board: {
          title: 'Ask for the receipt',
          lines: [
            'مُمْكِن فَاتُورَة، مِنْ فَضْلِكَ؟',
            'Could I have a receipt, please?',
            'الْمَجْمُوع ٤٢ دِينَار   the total is 42',
            'نَعَم، تَفَضَّل.   Yes, here you are.',
          ],
        },
      },
      { speak: { text: 'الْمَجْمُوع خَمْسَة وَأَرْبَعُون دِينَار', say: 'al-majmūʿ khamsa wa-arbaʿūn dīnār · al-maj-MOOʿ KHAM-sa wa-ar-baʿ-OON dee-NAAR', means: 'The total is forty-five dinars' } },
      { say: 'Say the total back aloud when a cashier tells it. If your number differs from hers, you have found a mistake before it cost you anything.' },
      { phrase: { text: 'مُمْكِن فَاتُورَة، مِنْ فَضْلِكَ؟', say: 'mumkin fātūra, min faḍlak · MUM-kin faa-TOO-ra min FAD-lak', means: 'Could I have a receipt, please?' } },
      { say: 'Check the receipt before you leave. Do the total again in your head, as in lesson six. A wrong total is easier to fix at the till than at home.' },
      { phrase: { text: 'الْمَجْمُوع خَمْسُون دِينَار', say: 'al-majmūʿ khamsūn dīnār · al-maj-MOOʿ kham-SOON dee-NAAR', means: 'The total is fifty dinars' } },
      {
        say: 'Different countries use different money. The dinar is one of several. Names change, the numbers work the same. Here are the ones you will meet most.',
        board: {
          title: 'Some currencies',
          lines: [
            'دِينَار   dinar — Jordan, Kuwait, Iraq …',
            'رِيَال   riyāl — Saudi Arabia, Qatar, Oman …',
            'دِرْهَم   dirham — the Emirates, Morocco',
            'The rate changes daily: always check it.',
          ],
        },
      },
      { phrase: { text: 'مَا سِعْر الدِّينَار الْيَوْم؟', say: 'mā siʿr ad-dīnār al-yawm · MAA SIʿR ad-dee-NAAR al-YOWM', means: 'What is the rate of the dinar today?' } },
      { say: 'سِعْر is a price or a rate. الْيَوْم is “today,” from يَوْم, day. To convert, use a rate from a bank or a trusted source, never a guess.' },
      { say: 'For practice we use a made-up rate: 1 dinar is 1.4 dollars. Real rates change daily, so look them up at a bank, an ATM or a reliable site.' },
      {
        solve: {
          title: 'Converting a price',
          prompt: 'A hotel bill is ٥٠ dinars. Using the practice rate of 1 dinar = 1.4 dollars, how many dollars is that? Type it in ordinary digits.',
          answer: 70,
          unit: 'dollars',
          accept: ['٧٠'],
          hints: ['Multiply the dinars by the rate: 50 × 1.4.', '50 × 1 = 50, and 50 × 0.4 = 20.'],
          solution: '50 × 1.4 = 70 dollars. In real life, ask your bank for the current rate and the fee.',
          after: 'Seventy dollars at the practice rate. Always say which rate you used.',
        },
      },
      { say: 'Many shops add a service charge or a tax to the bill, and it differs by place. Read the last line of the receipt, not just the prices above it.' },
      { say: 'If the card machine refuses, do not argue. Offer the other way, نَقْدًا, and stay calm. A smile at a till makes every problem smaller.' },
      { speak: { text: 'نَقْدًا، مِنْ فَضْلِكَ', say: 'naqdan, min faḍlak · NAQ-dan min FAD-lak', means: 'Cash, please' } },
      { check: {
        ask: 'A clerk says “الْمَجْمُوع ٤٢ دِينَار.” You hand over ٥٠. What is your change?',
        replies: ['٦ dinars', '٨ dinars', '٩٢ dinars', '١٠ dinars'],
        right: 1,
        why: '50 − 42 = 8, so ٨ dinars. The mistake to avoid is adding: ٩٢ is what you get if you add the two.',
      } },
      {
        lab: {
          title: 'Checking a receipt at the spice stall',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim has handed you a receipt for the team’s snacks. Check it before you file it.',
          steps: [
            { do: 'Read the receipt', see: 'Three lines: coffee ٢٠, dates ٣٥, saffron ٤٠. At the foot: “الْمَجْمُوع ٩٥.” Is it right?' },
            {
              do: 'Add the lines',
              ask: 'What do the three lines add up to?',
              replies: ['٩٥', '٩٠', '١٠٥'],
              right: 0,
              why: '20 + 35 + 40 = 95, so the total ٩٥ is right. Adding each line is the whole job.',
            },
            {
              do: 'Ask for the receipt properly',
              ask: 'You want a copy for your manager. What do you say?',
              replies: ['مُمْكِن فَاتُورَة، مِنْ فَضْلِكَ؟', 'نَقْدًا أَوْ بِطَاقَة؟', 'غَالِي كَثِير'],
              right: 0,
              why: 'Mumkin fātūra, min faḍlak? is the polite request. The second is the clerk’s question, and the third says it is expensive.',
            },
            { do: 'File it', see: 'You photograph the receipt and write the date and the reason on it. “شُكْرًا,” you say, and he answers “عَفْوًا.”' },
          ],
          record: 'Write your own three-line receipt in digits, add it and say the total aloud in Arabic.',
          after: 'You checked, asked and filed. That is exactly what an accounting team wants from a traveler.',
        },
      },
      {
        say: 'An expense report says what you spent, on what and when, with receipts behind it. Short and true: never round up, never add what you did not spend.',
        board: {
          title: 'A short expense report',
          lines: [
            'To: my manager · Re: Amman trip, snacks',
            'Coffee 20 · Dates 35 · Saffron 40',
            'Total: 95 dinars (≈ 133 dollars at 1.4)',
            'Receipt attached. Rate used: 1.4, practice.',
          ],
        },
      },
      {
        listen: {
          text: 'نَقْدًا أَوْ بِطَاقَة؟',
          ask: 'The cashier asks you this at the till. What does she ask?',
          replies: ['Cash or card?', 'How much?', 'Receipt or bag?'],
          right: 0,
          why: 'Naqdan is “in cash,” aw is “or” and biṭāqa is “card.” She wants to know how you will pay.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Card, please.”', accept: [...arabic('بطاقة من فضلك', 'بطاقة، من فضلك'), ...roman('biṭāqa min faḍlak', 'bitaqa min fadlak', 'biṭāqa min faḍl{i|a}k')], hint: 'biṭāqa + please' } },
      { translate: { ask: 'Write in Arabic or romanization: “Could I have a receipt, please?”', accept: [...arabic('ممكن فاتورة من فضلك', 'ممكن فاتورة، من فضلك'), ...roman('mumkin fātūra min faḍl{a|i}k')], hint: 'mumkin + receipt' } },
      { check: {
        ask: 'Your receipt says ٣٠ + ٢٥ + ١٠ = ٧٥, but the lines are right. What do you do?',
        replies: ['Check the sum: it is ٦٥, so ask the clerk to fix it', 'File it as ٧٥, to be safe', 'Report ٧٥ and keep the extra', 'Rip the receipt up'],
        right: 0,
        why: '30 + 25 + 10 = 65, so the total is wrong. Report true numbers and ask for a corrected receipt.',
      } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three habits of a good expense report in your own words.',
          example: 'Keep every receipt, check the total, and report only what I really spent, with the rate I used.',
        },
      },
      { say: 'Next time: the hardest and most useful work phrase, how to say you do not understand. Good work today.' },
    ],
    recap: [
      'At the till: نَقْدًا أَوْ بِطَاقَة؟ and, to keep a record, مُمْكِن فَاتُورَة، مِنْ فَضْلِكَ؟',
      'Currencies differ (دِينَار, رِيَال, دِرْهَم) and the rate changes daily: check it, never guess.',
      'Convert by multiplying by the rate, and say which rate you used. Check the total before you leave.',
      'An expense report is short and honest: items, total, rate, receipts. Never round up.',
    ],
    words: [
      { term: 'فَاتُورَة (fātūra)', means: 'a bill, a receipt', say: 'faa-TOO-ra' },
      { term: 'نَقْدًا (naqdan)', means: 'in cash', say: 'NAQ-dan' },
      { term: 'بِطَاقَة (biṭāqa)', means: 'a card', say: 'bi-TAA-qa' },
      { term: 'أَوْ (aw)', means: 'or', say: 'AW' },
      { term: 'سِعْر (siʿr)', means: 'a price, a rate', say: 'SIʿR' },
      { term: 'الْيَوْم (al-yawm)', means: 'today', say: 'al-YOWM' },
      { term: 'رِيَال (riyāl)', means: 'riyal (money)', say: 'ri-YAAL' },
      { term: 'دِرْهَم (dirham)', means: 'dirham (money)', say: 'dir-HAM' },
      { term: 'الْمَجْمُوع (al-majmūʿ)', means: 'the total', say: 'al-maj-MOOʿ' },
    ],
    homework: {
      deed: 'Write a three-receipt expense report and check every total',
      how: '1. Collect three real receipts from your own week (cover any card digits before you photograph them), or use three from an online menu or shop. 2. Check each total by adding the lines yourself. 3. Write a short expense report with a date, a reason and the total. 4. Write one Arabic sentence with مُمْكِن فَاتُورَة and say it aloud. Save the report and your note.',
      link: 'https://www.xe.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab103-12',
    title: 'On the job: when you do not understand',
    minutes: 14,
    goals: [
      'Say that you do not understand, ask for slower speech and ask for it written down',
      'Know when a beginner must stop and call a qualified interpreter',
      'Write a clear note that hands a customer over honestly',
    ],
    steps: [
      {
        say: 'Here is the most useful work Arabic you will ever learn: how to say you do not understand. It is not a failure. It is how professionals stay safe.',
        board: {
          title: 'ARAB 103 · I do not understand',
          lines: [
            'لَا أَفْهَم   I do not understand',
            'مَرَّة ثَانِيَة   once more',
            'تَكَلَّم بِبُطْء   speak slowly',
            'اُكْتُب، مِنْ فَضْلِكَ   write it, please',
          ],
        },
      },
      { say: 'Most customers are kind about a learner. They slow down, point and smile. Meet that kindness with the same: a warm voice, and a plain, honest phrase.' },
      { say: 'Picture a customer at your counter. He speaks fast, you catch two words, and you could nod and guess. Do not. A wrong guess costs more than a pause.' },
      { phrase: { text: 'لَا أَفْهَم، مَرَّة ثَانِيَة', say: 'lā afham, marra thāniya · LAA AF-ham MAR-ra thaa-NI-ya', means: 'I do not understand, once more' } },
      {
        say: 'Add two more tools. تَكَلَّم بِبُطْء, “speak slowly.” And اُكْتُب, “write.” A number or a name is far easier to read than to hear.',
        board: {
          title: 'Two more tools',
          lines: [
            'تَكَلَّم بِبُطْء، مِنْ فَضْلِكَ',
            'Speak slowly, please.',
            'اُكْتُب، مِنْ فَضْلِكَ',
            'Write it, please.',
          ],
        },
      },
      { say: 'The word لَا is in front of أَفْهَم, as with every verb. In speech you may also hear مَا أَفْهَم. They mean the same: I do not understand.' },
      { phrase: { text: 'مَا أَفْهَم', say: 'mā afham · MAA AF-ham', means: 'I do not understand (in speech)' } },
      { phrase: { text: 'تَكَلَّم بِبُطْء، مِنْ فَضْلِكَ', say: 'takallam bi-buṭʾ, min faḍlak · ta-KAL-lam bi-BUṬʾ min FAD-lak', means: 'Speak slowly, please' } },
      { speak: { text: 'اُكْتُب، مِنْ فَضْلِكَ', say: 'uktub, min faḍlak · UK-tub min FAD-lak', means: 'Write it, please' } },
      { say: 'Two small words buy you time. لَحْظَة means “one moment.” And هَلْ تَتَكَلَّم الْإِنْجِلِيزِيَّة؟ asks, “Do you speak English?” A real offer of help.' },
      {
        say: 'Now the standard that matters. In U.S. hospitals, courts and schools, important talk uses a qualified interpreter, not a beginner or a relative.',
        board: {
          title: 'Who may interpret',
          lines: [
            'A beginner (you): greetings, prices, directions.',
            'Never: medical, legal or safety talk.',
            'There, ask for a qualified interpreter:',
            'مُتَرْجِم   mutarjim — an interpreter',
          ],
        },
      },
      { speak: { text: 'لَحْظَة، مِنْ فَضْلِكَ', say: 'laḥẓa, min faḍlak · LAH-ẓa min FAD-lak', means: 'One moment, please' } },
      { phrase: { text: 'هَلْ تَتَكَلَّم الْإِنْجِلِيزِيَّة؟', say: 'hal tatakallam al-injlīziyya · HAL ta-ta-KAL-lam al-in-jlee-ZEE-ya', means: 'Do you speak English?' } },
      { speak: { text: 'مُمْكِن مُتَرْجِم، مِنْ فَضْلِكَ؟', say: 'mumkin mutarjim, min faḍlak · MUM-kin mu-TAR-jim min FAD-lak', means: 'Could we have an interpreter, please?' } },
      { say: 'Write down what you understood, even if it is little. A note of “three” and “room” helps the interpreter and the next clerk start from facts.' },
      { say: 'Honesty is part of the work. Do not say you are fluent when you are not. A customer would rather wait for a real interpreter than be misled.' },
      { check: {
        ask: 'A patient at your clinic desk speaks fast about pain and medicine. You catch three words. What is right?',
        replies: ['Guess and nod politely', 'Ask a family member to translate', 'Say لَا أَفْهَم and call a qualified interpreter', 'Answer in your own best Arabic'],
        right: 2,
        why: 'Medical talk needs a qualified interpreter. A beginner’s guess could harm the patient. Say you do not understand and call for help.',
      } },
      {
        lab: {
          title: 'A customer you cannot understand',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin plays a customer who talks too fast. Use the tools, and write the numbers down.',
          steps: [
            { do: 'Hear the customer', see: 'Yasmin says a long sentence quickly. You catch “ثَلَاثَة” and “غُرْفَة” and lose the rest.' },
            {
              do: 'Say you do not understand',
              ask: 'What do you say first?',
              replies: ['لَا أَفْهَم، مَرَّة ثَانِيَة', 'أُرِيد قَهْوَة', 'بِكَمْ هَذَا؟'],
              right: 0,
              why: 'Lā afham, marra thāniya: I do not understand, once more. The others order or ask a price.',
            },
            {
              do: 'Get the number safely',
              ask: 'She says a number so fast you lose it. What helps?',
              replies: ['اُكْتُب، مِنْ فَضْلِكَ', 'نَقْدًا أَوْ بِطَاقَة؟', 'هَلْ عِنْدَكَ حَجْز؟'],
              right: 0,
              why: 'Uktub, min faḍlak: write it, please. A number on paper cannot be misheard.',
            },
            { do: 'Hand her on', see: 'She writes “٣ غُرَف” and you say “لَحْظَة، مِنْ فَضْلِكَ.” You fetch your colleague, who speaks Arabic, and you say what you caught.' },
          ],
          record: 'Write a five-line scene: you cannot follow a customer and use three of today’s phrases.',
          after: 'You said the truth, got the number and handed her on. That is the professional way.',
        },
      },
      {
        say: 'Your last job is a short note. It says what the customer wanted, what you did and who has it now. It keeps the customer from starting over.',
        board: {
          title: 'A handover note',
          lines: [
            'Customer wanted: 3 rooms (she wrote ٣).',
            'I understood only: “three”, “room”.',
            'I did: asked for it in writing, called Sam.',
            'Sam (Arabic speaker) now helping her.',
          ],
        },
      },
      {
        listen: {
          text: 'تَكَلَّم بِبُطْء، مِنْ فَضْلِكَ',
          ask: 'A colleague practicing says this aloud. What is she asking for?',
          replies: ['Slower speech', 'The bill', 'A key'],
          right: 0,
          why: 'Takallam bi-buṭʾ is “speak slowly.” It is one of the most useful things a learner can say.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I do not understand.”', accept: [...arabic('لا أفهم', 'أنا لا أفهم'), ...roman('lā afham', 'ana lā afham', 'la afham')], hint: 'lā + afham' } },
      { translate: { ask: 'Write in Arabic or romanization: “Write it, please.”', accept: [...arabic('اكتب من فضلك', 'اكتب، من فضلك'), ...roman('uktub min faḍl{a|i}k')], hint: 'uktub + please' } },
      { check: {
        ask: 'You are not sure you caught a price. What is the best move?',
        replies: ['Pay what you think it is', 'Say غَالِي and leave', 'Ask مَرَّة ثَانِيَة or اُكْتُب', 'Hand over a big note'],
        right: 2,
        why: 'Ask for it once more or written. Never pay on a guess: a wrong number is a wrong payment.',
      } },
      { say: 'A last habit: thank the person for their patience. شُكْرًا لِصَبْرِكَ is lovely, but a plain شُكْرًا, said warmly, is already enough.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four phrases you will use most when you do not understand, and what each does.',
          example: 'لَا أَفْهَم (I do not understand) · مَرَّة ثَانِيَة (once more) · تَكَلَّم بِبُطْء (slowly) · اُكْتُب (write it).',
        },
      },
      { say: 'Next unit is your own project: one real thing, from a plan to a finished piece. Wonderful work today.' },
    ],
    recap: [
      'Say it honestly: لَا أَفْهَم, then مَرَّة ثَانِيَة, تَكَلَّم بِبُطْء, اُكْتُب، مِنْ فَضْلِكَ and لَحْظَة.',
      'Ask a number or a name written down. Never act on a guess.',
      'Medical, legal and safety talk needs a qualified interpreter. A beginner never takes that job.',
      'A handover note says what was wanted, what you did and who has it now.',
    ],
    words: [
      { term: 'لَا أَفْهَم (lā afham)', means: 'I do not understand', say: 'LAA AF-ham' },
      { term: 'بِبُطْء (bi-buṭʾ)', means: 'slowly', say: 'bi-BUṬʾ' },
      { term: 'تَكَلَّم (takallam)', means: 'speak (to a man)', say: 'ta-KAL-lam' },
      { term: 'اُكْتُب (uktub)', means: 'write (to a man)', say: 'UK-tub' },
      { term: 'لَحْظَة (laḥẓa)', means: 'one moment', say: 'LAH-ẓa' },
      { term: 'مُتَرْجِم (mutarjim)', means: 'an interpreter', say: 'mu-TAR-jim' },
      { term: 'الْإِنْجِلِيزِيَّة (al-injlīziyya)', means: 'English', say: 'al-in-jlee-ZEE-ya' },
      { term: 'هَلْ تَتَكَلَّم؟ (hal tatakallam)', means: 'Do you speak? (man)', say: 'HAL ta-ta-KAL-lam' },
    ],
    homework: {
      deed: 'Write and record a scene where you cannot understand and get help',
      how: '1. Write a ten-line counter scene: a customer speaks too fast, you use لَا أَفْهَم, تَكَلَّم بِبُطْء, اُكْتُب and لَحْظَة. 2. Add one line where you say you will call an interpreter. 3. Act both parts and record 45 seconds. 4. Write a four-line handover note in English. Save the script, recording and note.',
      link: 'https://www.ncihc.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab103-13',
    title: 'Your project: plan your pocket Arabic card',
    minutes: 13,
    goals: [
      'Choose a real scenario, a real listener and a clear finish line',
      'Pick the 24 phrases of your card and sort them into six groups',
      'Write a four-sitting plan with a date for each step',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will make one real thing and keep it: a one-page pocket card of Arabic and a recording of you using it.',
        board: {
          title: 'ARAB 103 · Your project',
          lines: [
            'Your Pocket Arabic:',
            'one page · 24 phrases · six groups',
            'a two-minute recording of a scene',
            'tried out on a real person',
          ],
        },
      },
      { say: 'Here is how it runs. Lesson 13 plans it, 14 makes it, 15 checks and improves it, and 16 finishes and shows it. Each homework is one step.' },
      { say: 'Professionals plan a small job the same way: what is it for, who is it for, how will we know it is done? We answer all three before writing a word.' },
      {
        say: 'First, what is it for? Pick one real scene you will be in: a café you like, a trip you are saving for, a neighbor’s shop, a job with Arabic speakers.',
        board: {
          title: 'The scene',
          lines: [
            'Where will I really use Arabic?',
            'Who will I speak to?',
            'What will I want to say there?',
            'Pick one scene. Small and real beats big.',
          ],
        },
      },
      { say: 'Second, who is it for? You, first. But a card is better when a real person hears it: a neighbor, a tutor or an exchange partner.' },
      {
        say: 'Third, the finish line. A plan is only real when you can tell when it is done. Write these three lines now, and keep them where you will see them.',
        board: {
          title: 'The finish line',
          lines: [
            'The card fits on one page, with 24 phrases.',
            'The recording is two minutes, with no long gaps.',
            'One real person has heard it and told me one thing.',
            'Done by: a date I write down.',
          ],
        },
      },
      {
        say: 'Now the 24 phrases. Six groups of four, drawn from what you already know. Choose the ones your scene needs. You are building a tool, not a test.',
        board: {
          title: 'Six groups of four',
          lines: [
            'Greet: مَرْحَبًا · أَهْلًا وَسَهْلًا · شُكْرًا · عَفْوًا',
            'Order: أُرِيد … · مِنْ فَضْلِكَ · بِدُون · مَعَ',
            'Price: بِكَمْ هَذَا؟ · غَالِي · رَخِيص · آخُذ',
            'Ask: هَلْ عِنْدَكُمْ …؟ · مُمْكِن … · لَيْسَ عِنْدِي · نَعَم',
            'Help: لَا أَفْهَم · مَرَّة ثَانِيَة · بِبُطْء · اُكْتُب',
          ],
        },
      },
      { phrase: { text: 'أُرِيد قَهْوَة بِدُون سُكَّر', say: 'urīd qahwa bidūn sukkar · oo-REED QAH-wa bi-DOON SUK-kar', means: 'I want coffee without sugar' } },
      { phrase: { text: 'هَلْ عِنْدَكُمْ عَصِير؟', say: 'hal ʿindakum ʿaṣīr · HAL ʿin-DA-kum ʿa-SEER', means: 'Do you have juice?' } },
      { speak: { text: 'مُمْكِن مَاء، مِنْ فَضْلِكَ؟', say: 'mumkin māʾ, min faḍlak · MUM-kin MAA-ʾ min FAD-lak', means: 'Could I have water, please?' } },
      { say: 'The sixth group is numbers, below the board: خَمْسَة, عَشَرَة, عِشْرُون and مِئَة, or four of your own. Say five prices without looking.' },
      { say: 'Choose each phrase because you will say it. Add any from lesson 9 or 12 your scene needs. If you run short of 24, fill the last rows from this class.' },
      { phrase: { text: 'غَالِي كَثِير، آخُذ كِيلُو', say: 'ghālī kathīr, ākhudh kīlū · GHAA-lee ka-THEER AA-khudh KEE-loo', means: 'Very expensive, I will take a kilo' } },
      { phrase: { text: 'لَا أَفْهَم، مَرَّة ثَانِيَة', say: 'lā afham, marra thāniya · LAA AF-ham MAR-ra thaa-NI-ya', means: 'I do not understand, once more' } },
      { speak: { text: 'بِكَمْ هَذَا؟ شُكْرًا', say: 'bikam hādhā? shukran · bi-KAM HAA-dhaa SHUK-ran', means: 'How much is this? Thank you' } },
      { speak: { text: 'هَلْ عِنْدَكُمْ شَاي؟', say: 'hal ʿindakum shāy · HAL ʿin-DA-kum SHAAY', means: 'Do you have tea?' } },
      { say: 'Be kind to yourself in this plan. Four short sittings of fifteen to forty-five minutes are enough. A small finished project beats a big half-done one.' },
      { say: 'Keep the card in your scene’s order. Greet first, then ask, then price, then thanks. The order on paper becomes the order in your mouth.' },
      { check: {
        ask: 'Which finish line is clear enough for a plan?',
        replies: ['“I will get better at Arabic”', '“A one-page card, 24 phrases, a two-minute recording, one listener, by Sunday”', '“Learn all the verbs”', '“Be fluent soon”'],
        right: 1,
        why: 'It names what, how much and by when, so you can tell when it is done. The others cannot be ticked off.',
      } },
      {
        lab: {
          title: 'Choosing your scene at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I will help you choose a scene with three questions. Answer for yourself.',
          steps: [
            { do: 'Name a real place', see: 'You write one place you will really be in: a café, a market, a hotel, a friend’s kitchen. I nod: “Small and real. Good.”' },
            {
              do: 'Pick what to cut',
              ask: 'Your scene is a café. Which of these can you leave off your card?',
              replies: ['Greet', 'Order', 'Price', 'A hotel-desk set of phrases'],
              right: 3,
              why: 'Hotel-desk phrases belong to another scene. A café needs a greeting, an order and a price. Keep the card to your scene.',
            },
            {
              do: 'Choose a listener',
              ask: 'Who is the best first listener for your recording?',
              replies: ['Nobody, I will keep it private', 'An Arabic speaker or a patient friend', 'A stranger in the street'],
              right: 1,
              why: 'A patient person, ideally an Arabic speaker, can tell you one useful thing. A stranger is not fair to ask.',
            },
            { do: 'Write the date', see: 'You write a finish date four sittings from now and put it where you will see it. A plan with a date is a promise.' },
          ],
          record: 'Write your scene, your listener and your finish date in three lines.',
          after: 'You have a scene, a listener and a date. That is a real plan.',
        },
      },
      {
        listen: {
          text: 'هَلْ عِنْدَكُمْ عَصِير؟',
          ask: 'You hear this at the café counter. What is the customer asking?',
          replies: ['Whether they have juice', 'The price of juice', 'For the bill'],
          right: 0,
          why: 'Hal ʿindakum opens the question and ʿaṣīr is juice. He is asking whether they have juice.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Do you have tea?” (to a shop)', accept: [...arabic('هل عندكم شاي'), ...roman('hal ʿindakum shāy', 'hal indakum shay')], hint: 'hal + ʿindakum + tea' } },
      { translate: { ask: 'Write in Arabic or romanization: “I want tea, please.”', accept: [...arabic('أريد شاي من فضلك', 'أريد شاي، من فضلك'), ...roman('urīd shāy min faḍl{a|i}k')], hint: 'urīd + tea + please' } },
      { check: {
        ask: 'Why choose only the phrases your scene needs?',
        replies: ['It is shorter to write', 'So the card is a tool you will actually use', 'A teacher asked for it', 'Fewer words are always better'],
        right: 1,
        why: 'A card for your own scene gets used, so the phrases get learned. A card of everything gets read once and left.',
      } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your plan: the scene, your listener, your finish line and four dates, one for each lesson.',
          example: 'Scene: the Lebanese bakery near work. Listener: my neighbor Amal. Card: 24 phrases, one page. Recording: two minutes. Done by: Sunday the 20th.',
        },
      },
      { say: 'Next time you make the card itself: typing Arabic, writing it out and recording your voice. Good planning today.' },
    ],
    recap: [
      'The project: a one-page pocket card of 24 Arabic phrases and a two-minute recording, tried on a real listener.',
      'A plan answers three questions: what is it for, who is it for, and how will you know it is done?',
      'Six groups of four phrases: greet, order, price, ask, help and numbers. Pick only what your scene needs.',
      'Write a finish date and four sitting dates. A plan with a date is a promise.',
    ],
    words: [
      { term: 'خُطَّة (khuṭṭa)', means: 'a plan', say: 'KHUT-ta' },
      { term: 'بِطَاقَة (biṭāqa)', means: 'a card', say: 'bi-TAA-qa' },
      { term: 'عِبَارَة (ʿibāra)', means: 'a phrase', say: 'ʿi-BAA-ra' },
      { term: 'صَفْحَة (ṣafḥa)', means: 'a page', say: 'SAF-ha' },
      { term: 'دَقِيقَتَان (daqīqatān)', means: 'two minutes', say: 'da-qee-QAA-tan' },
      { term: 'عَصِير (ʿaṣīr)', means: 'juice', say: 'ʿa-SEER' },
      { term: 'شَاي (shāy)', means: 'tea', say: 'SHAAY' },
      { term: 'مُمْكِن (mumkin)', means: 'possible · could I have', say: 'MUM-kin' },
    ],
    homework: {
      deed: 'Plan your pocket Arabic card: scene, 24 phrases, listener, dates',
      how: '1. Write your scene in one line and name a real listener. 2. List 24 phrases in six groups of four from ARAB 103 (use the class words). 3. Write your finish line: one page, two minutes, one listener. 4. Put four dates on a calendar, one per lesson, and set a phone reminder for each. Save the plan page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab103-14',
    title: 'Your project: make the card and record yourself',
    minutes: 14,
    goals: [
      'Set up an Arabic keyboard or write the phrases by hand',
      'Lay out the one-page card with the Arabic, the sound and the meaning',
      'Record a first two-minute take of your scene',
    ],
    steps: [
      {
        say: 'Today you make the thing. First the card, then the recording. Do not aim for perfect. Aim for a first version, because next lesson we improve it.',
        board: {
          title: 'ARAB 103 · Make it',
          lines: [
            '1  Keyboard or pen',
            '2  The card: Arabic · sound · meaning',
            '3  Check it with the ten-second check',
            '4  Record take one',
          ],
        },
      },
      { say: 'Start with how you will write. Typing in Arabic needs an Arabic keyboard on your phone or computer. Writing by hand also works, and Yasmin approves.' },
      { say: 'Every phone and computer lets you add a keyboard in its settings, under languages or keyboards. Add Arabic there, then switch with the globe key.' },
      {
        say: 'Arabic runs right to left, and the keyboard does that for you. Real texts drop the vowel marks, so your typing may too, with the sound beside it.',
        board: {
          title: 'Typing Arabic',
          lines: [
            'Add the Arabic keyboard in settings.',
            'Switch with the globe key.',
            'Text runs right to left by itself.',
            'You may skip vowel marks: keep the sound beside.',
          ],
        },
      },
      { phrase: { text: 'أَهْلًا وَسَهْلًا', say: 'ahlan wa-sahlan · AH-lan wa-SAH-lan', means: 'Welcome' } },
      { phrase: { text: 'بِكَمْ هَذَا؟', say: 'bikam hādhā · bi-KAM HAA-dhaa', means: 'How much is this?' } },
      {
        say: 'Now lay out the card. Three columns: the Arabic, how it sounds, what it means. One page, six groups, big enough to read at arm’s length with one eye.',
        board: {
          title: 'The card, one row',
          lines: [
            'Arabic:   أُرِيد قَهْوَة، مِنْ فَضْلِكَ',
            'Sound:    urīd qahwa, min faḍlak',
            'Meaning:  I want coffee, please',
            'Group:    Order',
          ],
        },
      },
      { speak: { text: 'أُرِيد قَهْوَة، مِنْ فَضْلِكَ', say: 'urīd qahwa, min faḍlak · oo-REED QAH-wa min FAD-lak', means: 'I want coffee, please' } },
      { speak: { text: 'بِكَمْ هَذَا؟ شُكْرًا', say: 'bikam hādhā? shukran · bi-KAM HAA-dhaa SHUK-ran', means: 'How much is this? Thank you' } },
      { phrase: { text: 'مُمْكِن مَاء، مِنْ فَضْلِكَ؟', say: 'mumkin māʾ, min faḍlak · MUM-kin MAA-ʾ min FAD-lak', means: 'Could I have water, please?' } },
      { phrase: { text: 'لَيْسَ عِنْدِي سُكَّر', say: 'laysa ʿindī sukkar · LAY-sa ʿIN-dee SUK-kar', means: 'I have no sugar' } },
      { speak: { text: 'هَلْ عِنْدَكُمْ غُرْفَة؟', say: 'hal ʿindakum ghurfa · HAL ʿin-DA-kum GHUR-fa', means: 'Do you have a room?' } },
      { say: 'Copy each phrase from your notes, not from memory. A wrong letter copied from a good source is easy to fix. A wrong letter from memory hides.' },
      {
        say: 'Then run the ten-second check on every row. Who is doing it? Does the front letter match? Is لَا before the verb? Is هَذَا or هَذِهِ right?',
        board: {
          title: 'Check every row',
          lines: [
            'Front letter matches who?',
            'لَا before the verb?',
            'هَذَا or هَذِهِ by the ending?',
            'Plural after 3–10, single after 20?',
          ],
        },
      },
      { say: 'Save every version with a date in its name: card-1, card-2. If you break something, you can go back, and you can see how far you have come.' },
      { say: 'Do not wait until the card is perfect. A rough card and a rough recording today are worth more than a perfect one that never gets made.' },
      { say: 'Recording tips. A quiet room, the phone about a hand’s width from your mouth, a voice memo app. Read slowly, with a short pause between phrases.' },
      { say: 'Your scene is a conversation, so say both parts: you and the shopkeeper. Change your voice a little if it helps. Two minutes is twenty short lines.' },
      { check: {
        ask: 'You wrote “بِكَمْ هَذَا؟” beside a row about a coffee (قَهْوَة). What does the check tell you?',
        replies: ['It is right', 'Change to هَذِهِ: قَهْوَة is feminine', 'Add هَلْ at the front', 'Change to لَيْسَ'],
        right: 1,
        why: 'Qahwa ends in ة, so use bikam hādhihi? Run the check on every row and you will catch this before you record.',
      } },
      {
        lab: {
          title: 'Laying out the card at the reed pen desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin will show how a clean page is laid out. You do the first row.',
          steps: [
            { do: 'Rule the columns', see: 'Yasmin draws two thin lines, three columns: Arabic, sound, meaning. “Always leave room,” she says, “to write a mend.”' },
            {
              do: 'Write a row',
              ask: 'You write the row for “How much is this one?” (a coffee). Which Arabic goes in the first column?',
              replies: ['بِكَمْ هَذَا؟', 'بِكَمْ هَذِهِ؟', 'هَلْ عِنْدَكُمْ؟'],
              right: 1,
              why: 'A coffee is feminine, so bikam hādhihi? The first is for a masculine thing, the third asks whether they have it.',
            },
            {
              do: 'Choose the order',
              ask: 'Where should the greeting row go?',
              replies: ['At the top, with the group Greet', 'At the bottom, last of all', 'Nowhere, you will remember it'],
              right: 0,
              why: 'The greeting comes first in a real conversation, so it comes first on the card.',
            },
            { do: 'Hold it at arm’s length', see: 'You hold the page out. If one row is hard to read, it is too small. Yasmin nods: “Bigger. A card is for a busy moment.”' },
          ],
          record: 'Write the first six rows of your own card and read them aloud.',
          after: 'You now have a clean first page. The rest is the same row again.',
        },
      },
      {
        listen: {
          text: 'أُرِيد قَهْوَة، مِنْ فَضْلِكَ',
          ask: 'You play back your recording and hear this. What did you say?',
          replies: ['I want coffee, please', 'How much is coffee?', 'I have coffee'],
          right: 0,
          why: 'Urīd is “I want,” qahwa is coffee and min faḍlak is “please.” Listening back catches what your eye misses.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “How much is this one?” (a feminine thing)', accept: [...arabic('بكم هذه'), ...roman('bikam hādhihi', 'bikam hadhihi')], hint: 'bikam + feminine this' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you.”', accept: [...arabic('شكرا'), ...roman('shukran', 'shokran')], hint: 'one word, ending -an' } },
      { check: {
        ask: 'Why copy each phrase from your notes rather than from memory?',
        replies: ['It is faster', 'A letter wrong from memory is hidden; copying from a source can be checked', 'Memory is never good', 'Teachers prefer it'],
        right: 1,
        why: 'A copied phrase can be checked against its source. A phrase from memory can hide a slip until the recording.',
      } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what goes on each row of your card, and what do you check before you record?',
          look: ['Arabic', 'sound', 'meaning', 'front letter', 'هَذَا', 'check'],
          model: 'Each row has the Arabic, how it sounds and what it means. Before recording I run the ten-second check: the front letter, لَا before the verb, and هَذَا or هَذِهِ.',
        },
      },
      { say: 'Next time you check and improve it, with a real listener. Good making today.' },
    ],
    recap: [
      'Set up an Arabic keyboard in settings, or write by hand. Text runs right to left; vowel marks are optional.',
      'One page, three columns: the Arabic, the sound, the meaning, in six groups. Copy each phrase from a source.',
      'Run the ten-second check on every row before you record.',
      'Record in a quiet room, read slowly, and say both parts of the scene. Two minutes is about twenty lines.',
    ],
    words: [
      { term: 'لَوْحَة الْمَفَاتِيح (lawḥat al-mafātīḥ)', means: 'a keyboard', say: 'LAW-hat al-ma-faa-TEEH' },
      { term: 'صَوْت (ṣawt)', means: 'a voice, a sound', say: 'SAWT' },
      { term: 'مَعْنَى (maʿnā)', means: 'a meaning', say: 'MAʿ-naa' },
      { term: 'تَسْجِيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
      { term: 'أَهْلًا وَسَهْلًا (ahlan wa-sahlan)', means: 'welcome', say: 'AH-lan wa-SAH-lan' },
      { term: 'بِكَمْ (bikam)', means: 'how much (for)', say: 'bi-KAM' },
      { term: 'مِنْ فَضْلِكَ (min faḍlak)', means: 'please', say: 'min FAD-lak' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
    ],
    homework: {
      deed: 'Make your one-page card and record your first take',
      how: '1. Set up an Arabic keyboard, or write by hand in clear letters. 2. Make the card: 24 rows, three columns (Arabic, sound, meaning), six groups, one page. 3. Run the ten-second check on every row and mend what you find. 4. Record a two-minute voice memo of your scene, both parts, and save the card and take one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab103-15',
    title: 'Your project: check it and make it better',
    minutes: 14,
    goals: [
      'Check your card and recording against a trusted source',
      'Ask a real person for one useful piece of feedback, safely',
      'Mend what you find and record a second, better take',
    ],
    steps: [
      {
        say: 'Good work needs a second look. Today you check your card, ask a real person to listen, and make it better. A first draft becomes good work here.',
        board: {
          title: 'ARAB 103 · Improve it',
          lines: [
            '1  Check against a source',
            '2  Ask one real person',
            '3  Mend, and log each slip',
            '4  Record take two',
          ],
        },
      },
      { say: 'First, a source. Look each phrase up in a dictionary. Wiktionary is free and often has sound, but anyone can edit it, so check a second source.' },
      { phrase: { text: 'بِكَمْ هَذِهِ؟', say: 'bikam hādhihi · bi-KAM HAA-dhi-hi', means: 'How much is this one? (feminine)' } },
      { phrase: { text: 'مَرْحَبًا، شُكْرًا', say: 'marḥaban, shukran · mar-HA-ban SHUK-ran', means: 'Hello, thank you' } },
      { say: 'Note that dictionaries can show a different spoken form from your class, since Arabic speech differs by country. The written form should still match.' },
      {
        say: 'Second, a real listener: a friend who speaks Arabic, a tutor or an exchange partner. They hear what you cannot. Ask politely, and say how short it is.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Say what it is: a two-minute practice.',
            'Say what you want: one thing to fix.',
            'Make it easy: send the recording.',
            'Thank them, however it goes.',
          ],
        },
      },
      { say: 'On a language-exchange site or app, keep safe. Use your first name, share no address or phone number, and keep chat inside the app.' },
      { phrase: { text: 'مُمْكِن مَرَّة ثَانِيَة؟', say: 'mumkin marra thāniya · MUM-kin MAR-ra thaa-NI-ya', means: 'Could you say it once more?' } },
      { phrase: { text: 'مَا اسْمُكَ؟', say: 'mā ismuk · MAA IS-muk', means: 'What is your name?' } },
      { speak: { text: 'شُكْرًا، مُمْكِن تَتَكَلَّم بِبُطْء؟', say: 'shukran, mumkin tatakallam bi-buṭʾ · SHUK-ran MUM-kin ta-ta-KAL-lam bi-BUṬʾ', means: 'Thank you. Could you speak slowly?' } },
      {
        say: 'A listener’s feedback is best when it is one thing. Ask “what is the one thing to fix first?” You will then fix that thing well.',
        board: {
          title: 'Good feedback questions',
          lines: [
            'What is the one thing to fix first?',
            'Was anything hard to understand?',
            'What sounded good?',
          ],
        },
      },
      { say: 'Third, mend. Take what they tell you and what the source shows. For each slip, mend the card, log one line and say the right form aloud.' },
      {
        say: 'Fourth, record again. The same scene and the same words. Compare take one with take two. The difference is the whole point of the lesson.',
        board: {
          title: 'Compare the takes',
          lines: [
            'Are the gaps shorter?',
            'Did I say هَذِهِ for feminine things?',
            'Are the numbers right, units first?',
            'Do I sound like I mean it?',
          ],
        },
      },
      { speak: { text: 'مُمْكِن مَرَّة ثَانِيَة؟', say: 'mumkin marra thāniya · MUM-kin MAR-ra thaa-NI-ya', means: 'Could you say it once more?' } },
      { speak: { text: 'عِنْدِي سَيَّارَة', say: 'ʿindī sayyāra · ʿIN-dee say-YAA-ra', means: 'I have a car' } },
      { say: 'If a listener corrects you, thank them and fix it, even if you thought you were right. If you doubt them, check a source, not your pride.' },
      { say: 'Keep every recording. In a month, play take one beside your newest one. Nothing shows your progress as clearly as hearing it.' },
      { say: 'Then thank them in a message. Short is fine: “Thank you for listening. Your tip about feminine words helped a lot.” People remember who thanked them.' },
      { check: {
        ask: 'A friend who speaks Arabic says your “بِكَمْ هَذَا؟” for a coffee should be هَذِهِ. What do you do?',
        replies: ['Argue, because it is in your notes', 'Thank her, check, and mend the card', 'Drop the phrase', 'Ignore it'],
        right: 1,
        why: 'Qahwa is feminine, so she is right. Thank her, check the source, mend the card and log the slip.',
      } },
      {
        lab: {
          title: 'Reviewing a draft card at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have a student’s draft card with some problems. Find them as a reviewer would.',
          steps: [
            { do: 'Read row one', see: 'The row says “أَنَا أَشْرَب قَهْوَة.” You check: I, front letter أ, right. No change.' },
            {
              do: 'Check row two',
              ask: 'Row two says “خَمْسَة دِينَار.” What is the mend?',
              replies: ['خَمْسَة دَنَانِير', 'خَمْسُون دَنَانِير', 'No change, it is right'],
              right: 0,
              why: 'Five takes the plural: khamsa danānīr. Khamsūn is fifty, so the second would change the price.',
            },
            {
              do: 'Check row three',
              ask: 'Row three says “لَا أُرِيد شَاي” as “I have no tea.” What is the mend?',
              replies: ['لَيْسَ عِنْدِي شَاي', 'هَلْ عِنْدِي شَاي', 'أَشْرَب شَاي'],
              right: 0,
              why: 'Not having uses laysa ʿindī: laysa ʿindī shāy. لَا أُرِيد means you do not want it.',
            },
            { do: 'Write the review', see: 'You write: “Rows 2 and 3 need mends. Row 1 is good. Say the numbers aloud to check.” Kind, specific and useful.' },
          ],
          record: 'Write three feedback lines for the draft: one thing good, two to mend.',
          after: 'That is a review: kind, specific and useful. Now ask for one on your own card.',
        },
      },
      {
        listen: {
          text: 'مُمْكِن مَرَّة ثَانِيَة؟',
          ask: 'A partner asks you this after your recording. What does she want?',
          replies: ['You to say it once more', 'The price', 'A receipt'],
          right: 0,
          why: 'Marra thāniya is “once more,” and mumkin makes it polite. She did not catch a phrase, so say it again, slowly.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Could you say it once more?”', accept: [...arabic('ممكن مرة ثانية'), ...roman('mumkin marra thāniya', 'mumkin marra thaniya')], hint: 'mumkin + once more' } },
      { translate: { ask: 'Write in Arabic or romanization: “What is your name?” (to a man)', accept: [...arabic('ما اسمك'), ...roman('mā ismuk', 'ma ismak', 'ma ismuk')], hint: 'mā + your name' } },
      { check: {
        ask: 'What is the safest way to use a language-exchange site?',
        replies: ['Share your address so they can send a card', 'Use your first name and keep chat in the app', 'Give your phone number early', 'Meet right away'],
        right: 1,
        why: 'First name only and chat inside the app. Never share an address or phone number with someone you have only met online.',
      } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three things you found wrong in your card or recording, and how you mended each one.',
          example: '1. Used هَذَا for قَهْوَة, so I changed it to هَذِهِ. 2. A long pause before the numbers, so I practiced them. 3. Wrote دِينَار after five, so I used دَنَانِير.',
        },
      },
      { say: 'Next time: finishing, showing and what to say about it on a résumé. Good improving today.' },
    ],
    recap: [
      'Check against more than one source: a dictionary with sound helps, but anyone can edit an open one.',
      'Ask one real person for one useful piece of feedback, and keep your safety first online.',
      'Mend each slip, log it, and say the right form aloud. Then record take two.',
      'Compare the takes: shorter gaps, right forms, units first, and a voice that means it.',
    ],
    words: [
      { term: 'مُرَاجَعَة (murājaʿa)', means: 'a review, a check', say: 'mu-raa-JA-ʿa' },
      { term: 'تَصْحِيح (taṣḥīḥ)', means: 'a correction', say: 'tas-HEEH' },
      { term: 'مُمْكِن (mumkin)', means: 'could you, possible', say: 'MUM-kin' },
      { term: 'مَرَّة ثَانِيَة (marra thāniya)', means: 'once more', say: 'MAR-ra thaa-NI-ya' },
      { term: 'مَا اسْمُكَ؟ (mā ismuk)', means: 'What is your name?', say: 'MAA IS-muk' },
      { term: 'شُكْرًا (shukran)', means: 'thank you', say: 'SHUK-ran' },
      { term: 'صَدِيق (ṣadīq)', means: 'a friend (man)', say: 'sa-DEEQ' },
      { term: 'مُعَلِّم (muʿallim)', means: 'a teacher (man)', say: 'mu-ʿAL-lim' },
    ],
    homework: {
      deed: 'Get one real piece of feedback and record a better second take',
      how: '1. Look up six phrases from your card in a dictionary such as Wiktionary and note any difference. 2. Send your take-one recording and card to one real listener (a friend, a tutor or a safe exchange partner) with a polite request. 3. Mend what you find and log each slip. 4. Record take two and listen to both takes. Save the feedback, the mended card and take two.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab103-16',
    title: 'Your project: finish it, show it, keep going',
    minutes: 14,
    goals: [
      'Finish your card and recording and use them in a real conversation',
      'Describe the project honestly on a résumé, in a portfolio or in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project, and of ARAB 103. You will finish the card, try it in real life, and learn how to say honestly what you did.',
        board: {
          title: 'ARAB 103 · Finish and show',
          lines: [
            '1  Finish the card and take three',
            '2  Use it in real life, once',
            '3  Name it: résumé, portfolio, interview',
            '4  Choose what comes next',
          ],
        },
      },
      { say: 'Finish first. Read your finish line from lesson 13. One page, 24 phrases, a two-minute recording and a listener. Tick each one, or do what is missing.' },
      { say: 'Then use it in real life, once. Order at the café, ask a price at the shop, or talk to your exchange partner. Real use is the exam no test can give.' },
      { phrase: { text: 'السَّلَامُ عَلَيْكُم', say: 'as-salāmu ʿalaykum · as-sa-LAA-mu ʿa-LAY-kum', means: 'Peace be upon you (hello)' } },
      { phrase: { text: 'شُكْرًا، مَعَ السَّلَامَة', say: 'shukran, maʿa s-salāma · SHUK-ran MA-ʿa s-sa-LAA-ma', means: 'Thank you, goodbye' } },
      { speak: { text: 'أُرِيد قَهْوَة بِدُون سُكَّر، مِنْ فَضْلِكَ', say: 'urīd qahwa bidūn sukkar, min faḍlak · oo-REED QAH-wa bi-DOON SUK-kar min FAD-lak', means: 'I want coffee without sugar, please' } },
      { phrase: { text: 'هَلْ عِنْدَكُمْ شَاي؟', say: 'hal ʿindakum shāy · HAL ʿin-DA-kum SHAAY', means: 'Do you have tea?' } },
      { phrase: { text: 'عَفْوًا، مَعَ السَّلَامَة', say: 'ʿafwan, maʿa s-salāma · AF-wan MA-ʿa s-sa-LAA-ma', means: 'You are welcome, goodbye' } },
      { speak: { text: 'بِكَمْ هَذِهِ؟ آخُذ', say: 'bikam hādhihi? ākhudh · bi-KAM HAA-dhi-hi AA-khudh', means: 'How much is this one? I will take it' } },
      { say: 'If it goes badly in real life, that is data, not failure. Write what you could not say and put it in your error log. Next time you will.' },
      {
        say: 'Now name the project. What can you honestly claim? You can order, count, ask a price and ask for help in Arabic, at a beginner’s level. Say that.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages',
            'Arabic: beginner (A1, self-assessed)',
            'Project: Pocket Arabic card and a recorded',
            'scene, tested with a real listener',
          ],
        },
      },
      { say: 'A1 is the first level of a European scale. No exam gave it, so say self-assessed. Say “a listener,” not “a native speaker,” unless true.' },
      {
        say: 'In a portfolio, show the card and the recording, with a two-line note: what it is, what you learned. In an interview, say it in one breath.',
        board: {
          title: 'Say it in an interview',
          lines: [
            '“I am learning Arabic, at a beginner level.',
            'I made a one-page phrase card and recorded',
            'a scene, and a real listener gave me',
            'feedback that I used to improve it.”',
          ],
        },
      },
      { speak: { text: 'مَعَ السَّلَامَة، شُكْرًا', say: 'maʿa s-salāma, shukran · MA-ʿa s-sa-LAA-ma SHUK-ran', means: 'Goodbye, thank you' } },
      { say: 'The best answer in an interview also shows a habit. “I practice ten minutes a day” is true, small and believable. Choose a habit you will keep.' },
      { say: 'Never claim fluency, and never claim a level you have not shown. People who speak Arabic will know in one sentence, and it costs you their trust.' },
      { check: {
        ask: 'Which line is honest on a résumé for this project?',
        replies: ['Arabic: fluent', 'Arabic: conversational, native level', 'Arabic: beginner (A1, self-assessed)', 'Arabic: certified'],
        right: 2,
        why: 'It says the level and how it was judged. The others claim more than a first class has shown.',
      } },
      {
        lab: {
          title: 'The pitch at the spice stall',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim plays an interviewer who is curious about your project. Say it honestly.',
          steps: [
            { do: 'Greet the interviewer', see: 'He smiles: “أَهْلًا وَسَهْلًا. حَدِّثْنِي.” Tell me. You answer “شُكْرًا” and begin.' },
            {
              do: 'Describe the project',
              ask: 'Which opening is best?',
              replies: ['“I speak Arabic.”', '“I made a phrase card and a recording and tested it.”', '“I am an expert.”'],
              right: 1,
              why: 'It says what you did, with a result. The first and the third claim more than you have shown.',
            },
            {
              do: 'Say what you learned',
              ask: 'He asks what was hardest. Which answer shows learning?',
              replies: ['“Nothing was hard.”', '“Feminine words: I fixed هَذِهِ after feedback.”', '“The weather.”'],
              right: 1,
              why: 'A real slip, found and mended, shows how you learn. That is what interviewers want to hear.',
            },
            { do: 'Say what is next', see: 'You say: “I will take ARAB 104 and keep practicing ten minutes a day.” He nods, and says “مُمْتَاز.”' },
          ],
          record: 'Write your own thirty-second pitch of the project, in English.',
          after: 'You described it honestly, with a result and a next step. That is a strong answer.',
        },
      },
      {
        say: 'What next? ARAB 104 takes you from the shop to the street: places, directions, days and signs. After it come stories and plans.',
        board: {
          title: 'What comes next',
          lines: [
            'ARAB 104: getting around',
            'ARAB 201–202: stories and plans',
            'Ten minutes a day beats an hour a month.',
            'Listen to Arabic you enjoy, every day.',
          ],
        },
      },
      { say: 'One last thing. Spoken Arabic differs by country, while the written form is shared. ARAB 302 will teach you to hear the differences.' },
      {
        listen: {
          text: 'مَعَ السَّلَامَة',
          ask: 'A shopkeeper says this as you leave. What does it mean?',
          replies: ['Goodbye', 'Welcome', 'How much?'],
          right: 0,
          why: 'Maʿa s-salāma is “goodbye,” literally “with peace.” You will hear it at every door.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you, goodbye.”', accept: [...arabic('شكرا مع السلامة', 'شكرا، مع السلامة'), ...roman('shukran maʿa s-salāma', 'shukran maʿa as-salāma', 'shukran maʿa salāma')], hint: 'shukran + goodbye' } },
      { translate: { ask: 'Write in Arabic or romanization: “I have no sugar.”', accept: [...arabic('ليس عندي سكر', 'ما عندي سكر'), ...roman('laysa ʿindī suk{k|}ar', 'mā ʿindī suk{k|}ar')], hint: 'laysa + ʿindī + sugar' } },
      { check: {
        ask: 'What is the best next step after ARAB 103?',
        replies: ['Stop until you feel ready', 'Practice ten minutes a day and take ARAB 104', 'Study only grammar', 'Memorize a hundred verbs at once'],
        right: 1,
        why: 'Short daily practice beats long rare sessions, and ARAB 104 builds straight on this class.',
      } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how will you describe your project honestly to someone who might hire you?',
          look: ['beginner', 'A1', 'card', 'recording', 'feedback', 'honest'],
          model: 'I made a one-page Arabic phrase card and a recorded scene, tested it with a real speaker and improved it from feedback. I say my level is beginner, A1, self-assessed.',
        },
      },
      { say: 'Well done. You wanted, counted, ordered, asked, asked for help, and made something real. مَعَ السَّلَامَة, and see you in ARAB 104.' },
    ],
    recap: [
      'Finish what your plan promised: the card, the recording and one real use. Real use is the best test.',
      'Name it honestly: “Arabic: beginner (A1, self-assessed)”, and the project beside it.',
      'In an interview, say what you made, what the feedback fixed, and what you do next, in one breath.',
      'Keep going: ten minutes a day, and ARAB 104. Never claim a level you have not shown.',
    ],
    words: [
      { term: 'السَّلَامُ عَلَيْكُم (as-salāmu ʿalaykum)', means: 'peace be upon you (hello)', say: 'as-sa-LAA-mu ʿa-LAY-kum' },
      { term: 'مَعَ السَّلَامَة (maʿa s-salāma)', means: 'goodbye', say: 'MA-ʿa s-sa-LAA-ma' },
      { term: 'مُمْتَاز (mumtāz)', means: 'excellent', say: 'mum-TAAZ' },
      { term: 'مُبْتَدِئ (mubtadiʾ)', means: 'a beginner', say: 'mub-TA-di-ʾ' },
      { term: 'مَشْرُوع (mashrūʿ)', means: 'a project', say: 'mash-ROOʿ' },
      { term: 'سِيرَة ذَاتِيَّة (sīra dhātiyya)', means: 'a résumé', say: 'SEE-ra dhaa-TEE-ya' },
      { term: 'مُقَابَلَة (muqābala)', means: 'an interview', say: 'mu-qaa-BA-la' },
      { term: 'غَدًا (ghadan)', means: 'tomorrow', say: 'GHA-dan' },
    ],
    homework: {
      deed: 'Finish the project, use it once in real life and write your résumé line',
      how: '1. Tick your finish line from lesson 13 and finish what is missing. 2. Use the card once in a real or practice conversation, and log what you could not say. 3. Write one résumé line and a 30-second interview answer, honestly. 4. Save the card, take three, the log and the lines. Pick your next step, and set a ten-minute daily reminder.',
      link: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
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
  {
    ask: 'You want to say “she lives in a city.” Which verb do you use?',
    replies: ['أَسْكُن', 'تَسْكُن', 'يَسْكُن', 'نَسْكُن'],
    right: 1,
    why: 'Taskun: ت is she (and you). أ is I, ي is he and ن is we.',
  },
  {
    ask: 'Which sentence has a slip?',
    replies: ['لَا أَشْرَب قَهْوَة', 'أَنْتِ تَكْتُبِين', 'أَنَا أَشْرَب مَاء', 'أَشْرَب لَا قَهْوَة'],
    right: 3,
    why: 'The لَا goes in front of the verb: لَا أَشْرَب قَهْوَة. In the last sentence it comes after the verb.',
  },
  {
    ask: 'How do you say the number 68?',
    replies: ['ثَمَانِيَة وَسِتُّون', 'سِتَّة وَثَمَانُون', 'سِتُّون وَثَمَانِيَة', 'ثَمَانُون وَسِتَّة'],
    right: 0,
    why: 'Arabic says the unit first: eight and sixty, thamāniya wa-sittūn. Eighty-six would be six and eighty.',
  },
  {
    ask: 'Dates cost ٨ dinars a kilo. What does a quarter kilo (رُبْع كِيلُو) cost?',
    replies: ['٤ dinars', '٨ dinars', '٢ dinars', '١٦ dinars'],
    right: 2,
    why: 'A quarter of eight is two. Four would be half a kilo, eight the whole kilo and sixteen two kilos.',
  },
  {
    ask: 'A guest is checking in at a busy lobby desk. What is the safest way to give the room number?',
    replies: ['Say it aloud so he hears', 'Say it to the next guest too', 'Write it on the key sleeve', 'Call it across the lobby'],
    right: 2,
    why: 'Anyone nearby can hear a room number, so write it and slide it across the desk.',
  },
  {
    ask: 'A guest says “عِنْدِي حَسَاسِيَّة مِنَ الْفُول السُّودَانِي.” What does the server do?',
    replies: ['Write it at the top of the ticket and tell the cook', 'Guess that the dish is fine', 'Take the nuts off the plate himself', 'Say nothing, to avoid worry'],
    right: 0,
    why: 'It is a peanut allergy. The kitchen must know exactly, and nobody guesses about an allergy.',
  },
  {
    ask: 'A patient at your clinic desk speaks quickly in Arabic about pain and medicine. You are a beginner. What is right?',
    replies: ['Guess and nod politely', 'Answer in your best Arabic', 'Ask a relative to translate', 'Say لَا أَفْهَم and call a qualified interpreter'],
    right: 3,
    why: 'Medical talk needs a qualified interpreter. A beginner’s guess, or a relative’s, could harm the patient.',
  },
  {
    ask: 'A bill is 40 dinars. With a practice rate of 1 dinar = 1.4 dollars, how many dollars is it?',
    replies: ['44', '56', '41.4', '28.6'],
    right: 1,
    why: '40 × 1.4 = 56 dollars. Always say which rate you used, and check today’s real rate.',
  },
  {
    ask: 'Why should a real person hear your recording before you call a project finished?',
    replies: ['To tell you what you cannot hear in yourself', 'Because the plan requires a crowd', 'To copy their accent', 'To score points'],
    right: 0,
    why: 'A listener catches slips your own ears miss, and one useful correction improves the whole piece.',
  },
  {
    ask: 'Which line is honest on a résumé after this class?',
    replies: ['Arabic: fluent', 'Arabic: native level', 'Arabic: beginner (A1, self-assessed)', 'Arabic: translator'],
    right: 2,
    why: 'It states the level and how it was judged. The others claim more than a first class has shown.',
  },
];
